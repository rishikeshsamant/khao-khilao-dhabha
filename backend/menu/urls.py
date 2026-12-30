from django.urls import path
from .views import CategoryListView, MenuItemListView

urlpatterns = [
    path('categories/', CategoryListView.as_view(), name='category-list'),
    path('menu/', MenuItemListView.as_view(), name='menu-list'),
]