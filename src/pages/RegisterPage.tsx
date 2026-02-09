import { useNavigate } from 'react-router';
import FieldInput from '../components/FieldInput';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, type RegisterSchema } from '../schemas/authSchema';
import { axiosInstance } from '../config/axios.config';
import { AxiosError } from 'axios';
import { toast } from 'sonner';

export default function RegisterPage() {
  const navigate = useNavigate();
  const {
    setError,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const onSubmit = async (data: RegisterSchema) => {
    console.log('data', data);
    try {
      await axiosInstance.post('/auth/register', data);
      toast.success('Register Success');
      navigate('/auth/login');
    } catch (error) {
      console.log('error', error);
      if (error instanceof AxiosError) {
        const message = error.response?.data?.message;
        toast.error(message);
        setError('username', { message });
        return;
      }
      toast.error('Register Error');
    }
  };
  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-50 gap-4">
      <div className="justtify-center items-center py-8">
        <p className="text-3xl font-bold">สมัครสมาชิก</p>
        <div>
          หรือ
          <button className="hover:cursor-pointer text-blue-700">
            เข้าสู่ระบบ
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
          <label htmlFor="" className="flex flex-col">
            Role
            <select className="border rounded-md p-2" {...register('role')}>
              <option value="DOCTOR">DOCTOR</option>
              <option value="PATIENT">PATIENT</option>
            </select>
          </label>
          <button className="rounded-md mt-4 bg-blue-500 text-white py-2 w-full hover:cursor-pointer">
            {isSubmitting ? 'กำลังโหลด ...' : 'สมัครสมาชิก'}
          </button>
        </form>
      </div>
    </div>
  );
}
