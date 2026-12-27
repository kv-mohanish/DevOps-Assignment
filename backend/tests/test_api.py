import unittest
from fastapi.testclient import TestClient
from app.main import app


class IntegrationTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)

    def test_health(self):
        response = self.client.get("/api/health")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["status"], "healthy")

    def test_message(self):
        response = self.client.get("/api/message")
        self.assertEqual(response.status_code, 200)
        self.assertIn("integrated", response.json()["message"])

    def test_cors_default_local_origin(self):
        response = self.client.get("/api/health", headers={"Origin": "http://localhost:3000"})
        self.assertEqual(response.headers.get("access-control-allow-origin"), "http://localhost:3000")

    def test_untrusted_origin(self):
        response = self.client.get("/api/health", headers={"Origin": "https://untrusted.invalid"})
        self.assertNotIn("access-control-allow-origin", response.headers)


if __name__ == "__main__":
    unittest.main()
