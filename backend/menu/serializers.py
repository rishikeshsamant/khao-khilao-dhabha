from rest_framework import serializers
from .models import Category, MenuItem


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'image', 'display_order']


class MenuItemSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_slug = serializers.CharField(source='category.slug', read_only=True)

    class Meta:
        model = MenuItem
        fields = [
            'id',
            'name',
            'category',
            'category_name',
            'category_slug',
            'description',
            'price',
            'rating',
            'prep_time',
            'is_bestseller',
            'is_veg',
            'is_available',
            'image',
        ]