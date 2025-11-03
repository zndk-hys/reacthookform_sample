import { Controller, useForm } from "react-hook-form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type FormData = {
  role: string;
}

export default function Form() {
  const {handleSubmit, control} = useForm<FormData>({
    defaultValues: {
      role: '', // 初期状態で値が無いと非制御コントロールとして扱われてしまうため初期値を明示
    }
  });

  // バリデーションエラーがない場合にのみ発火
  const onSubmit = (data: FormData) => {
    // サーバーへの送信などはここで行う
    console.log(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <Controller
          name="role"
          control={control}
          render={({ field: { onChange, ...field } }) => (
            <Select onValueChange={onChange} {...field}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Theme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>
          )} />
      </div>
      <button type="submit">submit</button>
    </form>
  )
}