

import Image
 from 'next/image';
import Button from '@mui/material/Button'
import connectDB from '@/lib/db';
import TodoForm from '@/components/todo-form';

export default function Home() {
  return (
   <div className='min-h-screen bg-background'>
  <div className='container mx-auto px-4 py-8 max-w-2xl'>
<header className='text-center mb-8'>
  <h1 className='text-4xl font-bold text-foregroung mb-2'>Todo App</h1>
  <p className='text-muted-foreground'>Built with Next.js,Zustand, Tanstack Query ,zod</p>
<main>
  <TodoForm/>
</main>
</header>
<footer className='mt-12 text-center text-sm text-muted-foreground' >
<p>
  This app is developed by Mayank Verma.
</p>
</footer>
  </div>
   </div>
  );
}
