import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import type { Product } from "./columns";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const deleteProductDetails = async (product: Product) => {
  const response = await fetch(`https://dummyjson.com/products/${product.id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to Delete product");
  }

  return response.json();
};

interface DeleteProductsProps {
  product: Product;
}

const DeleteProduct = ({ product }: DeleteProductsProps) => {
  const [open, setOpen] = useState(false);

  //const [isSubmitting, setIsSubmitting] = useState(false);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: deleteProductDetails,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["fetchProduct"] });
      setOpen(false);
    },
  });

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    // setIsSubmitting(true);
    // try {
    //   const response = await fetch(
    //     `https://dummyjson.com/products/${product.id}`,
    //     {
    //       method: "DELETE",
    //     }
    //   );

    //   if (!response.ok) {
    //     throw new Error("Failed to Delete product");
    //   }

    //   const newProduct = await response.json();
    //   console.log("Product Deleted successfully:", newProduct);

    //   setOpen(false);

    //   onDeleteSuccess();
    // } catch (error) {
    //   console.error("Error submitting form:", error);
    // } finally {
    //   setIsSubmitting(false);
    // }
    mutation.mutate(product);
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Trash2 />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. Are you sure you want to permanently
            delete this item from our servers?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button
            type="submit"
            disabled={mutation.isPending}
            onClick={handleSubmit}
          >
            {" "}
            {mutation.isPending ? "Deleting..." : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteProduct;
