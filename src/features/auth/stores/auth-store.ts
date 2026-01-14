import { makeAutoObservable } from 'mobx';
import { notification } from 'antd';
import { authApi } from '../api/auth-api.ts';
import { LoginDto } from '../types/auth.ts';

class AuthStore {
  isLoggedIn: boolean = false;

  isLoading: boolean = false;

  setLoggedIn = (value: boolean) => {
    this.isLoggedIn = value;
  };

  setLoading = (value: boolean) => {
    this.isLoading = value;
  };

  login = async (dto: LoginDto) => {
    this.setLoading(true);

    try {
      const data = await authApi.login(dto);

      localStorage.setItem('token', data.access_token);

      this.setLoggedIn(true);
    } catch (e: any) {
      notification.error({ message: e.response.data.detail });
    } finally {
      this.setLoading(false);
    }
  };

  constructor() {
    makeAutoObservable(this);
  }
}

export const authStore = new AuthStore();
