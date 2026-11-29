
from django.test import TestCase
from .models import Product


class ProductModelTest(TestCase):

    def test_create_product(self):
        product = Product.objects.create(
            name="Wireless Mouse",
            quantity=10,
            price=1500.00,
            description="Wireless computer mouse"
        )

        self.assertEqual(product.name, "Wireless Mouse")
        self.assertEqual(product.quantity, 10)
        self.assertEqual(str(product), "Wireless Mouse")
