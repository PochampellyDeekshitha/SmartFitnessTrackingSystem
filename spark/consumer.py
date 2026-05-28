import requests
from pyspark.sql import SparkSession
from pyspark.sql.functions import *
from pyspark.sql.types import *

spark = SparkSession.builder \
    .appName("FitnessStreaming") \
    .config("spark.jars.packages",
            "org.apache.spark:spark-sql-kafka-0-10_2.12:3.5.0") \
    .getOrCreate()

df = spark.readStream \
    .format("kafka") \
    .option("kafka.bootstrap.servers", "localhost:9092") \
    .option("subscribe", "fitness_data") \
    .option("startingOffsets", "latest") \
    .load()

# Convert to JSON
schema = StructType() \
    .add("user_id", IntegerType()) \
    .add("steps", IntegerType()) \
    .add("heart_rate", IntegerType()) \
    .add("calories", IntegerType()) \
    .add("distance", DoubleType())

json_df = df.selectExpr("CAST(value AS STRING)")

parsed_df = json_df.select(from_json(col("value"), schema).alias("data")).select("data.*")

# 🚨 ALERT LOGIC
alert_df = parsed_df.withColumn(
    "alert",
    when(col("heart_rate") > 110, "HIGH HEART RATE ⚠️").otherwise("Normal")
)

# Show result
def send_to_backend(df, epoch_id):
    for row in df.collect():
        requests.post("http://127.0.0.1:5000/add", json=row.asDict())

query = alert_df.writeStream \
    .foreachBatch(send_to_backend) \
    .start()

query.awaitTermination()