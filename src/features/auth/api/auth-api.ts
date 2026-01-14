import { http } from '../../../app/api/http-service.ts';
import { LoginDto } from '../types/auth.ts';

class AuthApi {
  login = async (dto: LoginDto) => {
    const response = await http.post('/bo_login', dto);

    return response.data;
  };
}

export const authApi = new AuthApi();
