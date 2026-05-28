from kafka import KafkaProducer
import json
import time
import random

producer = KafkaProducer(
    bootstrap_servers='localhost:9092',
    api_version=(0, 11, 5),
    value_serializer=lambda v: json.dumps(v).encode('utf-8')
)

print("Producer started...")

while True:
    data = {
        "user_id": 1,
        "steps": random.randint(0, 20),
        "heart_rate": random.randint(60, 130),
        "calories": random.randint(1, 10),
        "distance": round(random.uniform(0.1, 1.0), 2)
    }

    producer.send('fitness_data', data)
    print("Sent:", data)

    time.sleep(2)