import { Link, useLoaderData, useRevalidator } from 'react-router';
import type { HealthRecordSchema } from '../schemas/healthRecordSchema';
import { AxiosError } from 'axios';
import { toast } from 'sonner';
import { axiosInstance } from '../config/axios.config';

type HealthRecordsType = HealthRecordSchema & {
  id: string;
};

export default function HealthRecordListPage() {
  const healthRecords = useLoaderData<HealthRecordsType[]>();
  console.log('healthRecords', healthRecords);
  const revalidator = useRevalidator();

  const handleDelete = async (id: string) => {
    try {
      const res = await axiosInstance.delete(`/health-records/${id}`);
      console.log('res.data', res.data);
      toast.success('delete success');
      revalidator.revalidate();
    } catch (error) {
      if (error instanceof AxiosError) {
        const message = error.response?.data?.message;
        toast.error(message);
      }
      toast.error('something went wrong');
    }
  };
  return (
    <div className="bg-gray-50 h-screen px-20 py-4">
      <div className="flex justify-between w-full">
        <h1 className="font-bold text-3xl">Health Records</h1>
        <Link
          to="/health-records/create"
          className="bg-blue-600 text-white text-sm font-bold rounded-md px-4 py-2"
        >
          + สร้างบันทึกใหม่
        </Link>
      </div>
      <table>
        <tr>
          <th>TYPE</th>
          <th>VALUE</th>
          <th>UNIT</th>
          <th>NOTE</th>
          <th>ACTION</th>
        </tr>
        {healthRecords.map((el) => (
          <tr key={el.id}>
            <td>{el.type}</td>
            <td>{el.value}</td>
            <td>{el.unit}</td>
            <td>{el.note}</td>
            <td>
              <button>แก้ไข</button>
              <button onClick={() => handleDelete(el.id)}>ลบ</button>
            </td>
          </tr>
        ))}
      </table>
    </div>
  );
}
