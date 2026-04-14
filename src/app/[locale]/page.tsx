"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  useCreateTodo,
  useDeleteImage,
  useDeleteTodo,
  useTodo,
  useUpdateTodo,
} from "@/src/api/todoApi";
import { useState } from "react";
import { useForm } from "react-hook-form";

const Page = () => {
  const { data, isLoading, isError, error } = useTodo();
  const deleteTodo = useDeleteTodo();
  const createTodo = useCreateTodo();
  const updateTodo = useUpdateTodo();
  const deleteImage = useDeleteImage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [idx, setIdx] = useState<number | null>(null);

  const showModal = (e) => {
    if (e) {
      setIdx(e.id);
      reset({
        name: e.name,
        description: e.description,
      });
    } else {
      setIdx(null);
      reset({
        name: "",
        description: "",
      });
    }
    setIsModalOpen(true);
  };
  const hideModal = () => {
    setIsModalOpen(false);
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data: any) => {
    if (idx) {
      updateTodo.mutate({ id: idx, ...data });
      hideModal();
    } else {
      const formData = new FormData();
      formData.append("Name", data.name);
      formData.append("Description", data.description);
      for (let i = 0; i < data.image.length; i++) {
        formData.append("Images", data.image[i]);
      }
      createTodo.mutate(formData);
      hideModal();
      reset();
    }
  };

  if (isLoading) return <div className="p-6">Loading...</div>;
  if (isError) return <div className="p-6">Error: {error.message}</div>;

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Todo List</h1>
        <Button onClick={() => showModal(null)}>Create</Button>
      </div>

      <div className="rounded-2xl border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Images</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data?.map((e: any) => (
              <TableRow key={e.id}>
                <TableCell className="font-medium">{e.name}</TableCell>
                <TableCell>{e.description}</TableCell>
                <TableCell>
                  <span
                    className={`px-2 py-1 rounded-md text-xs ${
                      e.isCompleted
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {e.isCompleted ? "Active" : "Inactive"}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2 flex-wrap">
                    {e.images?.map((img: any) => (
                      <div key={img.id} className="relative group">
                        <img
                          className="w-[60px] h-[60px] object-cover rounded-md border"
                          src={`http://37.27.29.18:8001/images/${img.imageName}`}
                          alt={e.name}
                        />
                        <button
                          onClick={() => deleteImage.mutate(img.id)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded opacity-0 group-hover:opacity-100"
                        >
                          x
                        </button>
                      </div>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="text-right space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => showModal(e)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => deleteTodo.mutate(e.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={isModalOpen} onOpenChange={hideModal}>
        <DialogContent className="space-y-4">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input {...register("name")} placeholder="Name" />
            <Input {...register("description")} placeholder="Description" />
            <Input type="file" multiple {...register("image")} />
            <Button type="submit" className="w-full">
              {idx ? "Update" : "Create"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Page;
//new