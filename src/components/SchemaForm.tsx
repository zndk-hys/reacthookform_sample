import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form"
import * as z from "zod";

const schema = z.object({
  name: z.string().min(1, '必須項目です'),
  email: z.email('メール形式で入力してください').or(z.literal('')),
});

type FormData = z.infer<typeof schema>;

export default function SendForm() {
  const {handleSubmit, register, formState: {errors}} = useForm({
    resolver: zodResolver(schema)
  });

  // バリデーションエラーがない場合にのみ発火
  const onSubmit = (data: FormData) => {
    console.log(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <input {...register('name')} />
        {errors.name && <p>{errors.name.message}</p>}
      </div>
      <div>
        <input {...register('email')} />
        {errors.email && <p>{errors.email.message}</p>}
      </div>
      <button type="submit">submit</button>
    </form>
  )
}