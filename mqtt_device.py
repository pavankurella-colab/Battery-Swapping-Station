import json
import time
import random
import ssl
from datetime import datetime
import paho.mqtt.client as mqtt

# AWS IoT SETTINGS
ENDPOINT = "a1v7t3vldhicmi-ats.iot.us-east-1.amazonaws.com"
CLIENT_ID = "test_device_01"
TOPIC = "iot/s3"

# CERTIFICATES
CA_PATH = "AmazonRootCA1 (1).pem"
CERT_PATH = "6a4fa01a3cbf752e2ab3fa0a6c4c6ac3c15f3d8f4eda48c2deb8c002c01b67ae-certificate.pem.crt"
KEY_PATH = "6a4fa01a3cbf752e2ab3fa0a6c4c6ac3c15f3d8f4eda48c2deb8c002c01b67ae-private.pem.key"

def on_connect(client, userdata, flags, rc):
    print("Connected to AWS IoT. Code:", rc)

client = mqtt.Client(client_id=CLIENT_ID)
client.on_connect = on_connect

client.tls_set(
    ca_certs=CA_PATH,
    certfile=CERT_PATH,
    keyfile=KEY_PATH,
    tls_version=ssl.PROTOCOL_TLSv1_2
)

client.connect(ENDPOINT, 8883)
client.loop_start()

total_swaps = 0
total_money_spent = 0
current_battery_id = f"BAT-{random.randint(1000,9999)}"

stations = ["Station_A", "Station_B", "Station_C"]

while True:

    total_swaps += 1
    swap_cost = random.choice([80, 90, 100])
    total_money_spent += swap_cost

    old_battery_id = current_battery_id
    current_battery_id = f"BAT-{random.randint(1000,9999)}"

    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    payload = {
        "device_id": CLIENT_ID,

        # Battery details
        "current_battery_id": current_battery_id,
        "battery_status": random.choice(["ACTIVE", "CHARGING", "SWAPPED"]),
        "battery_health_percent": round(random.uniform(70, 100), 2),
        "battery_charge_percent": random.randint(20, 100),

        # GPS LOCATION
        "latitude": round(random.uniform(16.540, 16.550), 6),
        "longitude": round(random.uniform(81.730, 81.740), 6),

        # Swapping info
        "total_swaps": total_swaps,
        "current_station": random.choice(stations),
        "swap_time": now,

        # Billing
        "last_swap_cost": swap_cost,
        "total_money_spent": total_money_spent,

        "timestamp": int(time.time())
    }

    client.publish(TOPIC, json.dumps(payload))

    print("\nSent data:")
    print(json.dumps(payload, indent=4))

    time.sleep(10)