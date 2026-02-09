import { useNavigate } from 'react-router';
import FieldInput from '../components/FieldInput';
import { useAuthStore } from '../stores/user.store';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginSchema } from '../schemas/authSchema';
import { axiosInstance } from '../config/axios.config';
import { toast } from 'sonner';
import { AxiosError } from 'axios';

export default function LoginPage() {
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  const {
    setError,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginSchema) => {
    // console.log('data', data);
    try {
      const res = await axiosInstance.post('/auth/login', data);
      console.log('res.data', res.data);
      const user = res.data.data.user;

      const accessToken = res.data.data.token;
      setAuth(user, accessToken);

      toast.success(res.data.message);
      navigate('/health-records');
    } catch (error) {
      if (error instanceof AxiosError) {
        const message = error.response?.data?.message;
        toast.error(message);
        setError('username', { message });
        return;
      }
      toast.error('login error');
    }
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-50 gap-4">
      <div className="justtify-center items-center py-8">
        <p className="text-3xl font-bold">เข้าสู่ระบบ</p>
        <div>
          หรือ
          <button className="hover:cursor-pointer text-blue-700">
            สมัครสมาชิก
          </button>
        </div>
      </div>
      <div className="flex flex-col">
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldInput
            label="Username"
            error={errors.username?.message}
            {...register('username')}
          />
          <FieldInput
            label="Password"
            error={errors.password?.message}
            {...register('password')}
          />
          <button className="rounded-md bg-blue-500 text-white py-2 mt-4 w-full">
            {isSubmitting ? 'กำลังโหลด ...' : 'เข้าสู่ระบบ'}
          </button>
        </form>
      </div>
    </div>
  );
}
