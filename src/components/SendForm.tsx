import { useForm } from "react-hook-form"

type FormData = {
  name: string;
}

export default function SendForm() {
  const {handleSubmit, register, formState: {isSubmitting}} = useForm<FormData>();

  // バリデーションエラーがない場合にのみ発火
  const onSubmit = async (_data: FormData) => {
    // 送信する代わりに1000秒待機
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('name')} />
      <button type="submit" disabled={isSubmitting}>submit</button>
      {isSubmitting && <p>送信中...</p>}
    </form>
  )
}