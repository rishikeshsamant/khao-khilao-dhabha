from django.db.models import Q
from rest_framework import generics
from .models import Category, MenuItem
from .serializers import CategorySerializer, MenuItemSerializer


class CategoryListView(generics.ListAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


class MenuItemListView(generics.ListAPIView):
    serializer_class = MenuItemSerializer

    def get_queryset(self):
        queryset = MenuItem.objects.select_related('category').filter(is_available=True)

        category = self.request.query_params.get('category')
        search = self.request.query_params.get('search')
        bestseller = self.request.query_params.get('bestseller')

        if category and category.lower() != 'all':
            queryset = queryset.filter(
                Q(category__slug__iexact=category) | Q(category__name__iexact=category)
            )

        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) | Q(description__icontains=search)
            )

        if bestseller and bestseller.lower() in ('true', '1', 'yes'):
            queryset = queryset.filter(is_bestseller=True)

        return queryset

class MenuItemDetailView(generics.RetrieveAPIView):
    queryset = MenuItem.objects.select_related('category').filter(is_available=True)
    serializer_class = MenuItemSerializer