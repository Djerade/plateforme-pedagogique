from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from .models import CustomUser


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        user = self.user
        if not (getattr(user, 'is_admin', False) or user.is_superuser):
            raise serializers.ValidationError(
                'Accès réservé aux administrateurs de la plateforme.'
            )
        return data

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['username'] = user.username
        token['is_admin'] = user.is_admin
        token['is_superuser'] = user.is_superuser
        if user.institut:
            token['institut_id'] = user.institut.id
            token['institut_nom'] = user.institut.nom
        return token


class AdminUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = ['id', 'username', 'email', 'is_admin', 'is_superuser', 'institut']
        read_only_fields = ['id']
