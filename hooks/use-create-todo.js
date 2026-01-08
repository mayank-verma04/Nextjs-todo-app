import { createTodo } from "@/actions/todo-actions";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTodoStore } from "@/stores/todo-store";

export const todokeys = {
  all: ["todo"],
  lists: () => [...todokeys.all, "list"],
};
export function useCreateTodo() {
  const queryClient = useQueryClient();
  const addTodo = useTodoStore((state) => state.addTodo);

  return useMutation({
    mutationFn: (data) => createTodo(data),
    onSuccess: (result) => {
      if (result.success) {
        console.log(result.data );
        
        addTodo(result.data);

        queryClient.invalidateQueries({
          queryKey: todokeys.lists(),
        });
      }
    },
  });
}
