import FieldInput from '../components/FieldInput';

export default function CreateHealthRecordPage() {
  return (
    <div className="bg-gray-50 h-screen px-90 py-8">
      <h1 className="font-bold text-3xl">สร้างบันทึกสุขภาพใหม่</h1>
      <div className="px-4 py-4 bg-white">
        <FieldInput label="Type" />
        <FieldInput label="Value" />
        <FieldInput label="Unit" />
        <FieldInput label="Note" />
      </div>
    </div>
  );
}
