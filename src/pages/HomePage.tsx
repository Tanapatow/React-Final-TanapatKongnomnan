export default function HomePage() {
  return (
    <div className="flex flex-col justify-center items-center h-96">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-6xl font-bold">Healthcare System</h1>
        <h1 className="text-4xl text-blue-500 font-bold">
          ระบบจัดการข้อมูลสุขภาพ
        </h1>
        <p className="text-gray-700">
          ระบบบันทึกและจัดการข้อมูลสุขภาพส่วนบุคคล
          ติดตามสุขภาพของคุณได้อย่างง่ายดาย
        </p>
      </div>
    </div>
  );
}
