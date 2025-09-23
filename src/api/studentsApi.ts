import type StudentInterface from '@/types/StudentInterface';

export const getStudentsApi = async (): Promise<StudentInterface[]> => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API}students`);

    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}${response.statusText}`);
    }
    const student = await response.json() as StudentInterface[];
    return student;
  }
  catch (err) {
    console.log('>>> getSudentsApi', err);
    return [] as StudentInterface[];
  }
};
