import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Pencil } from "lucide-react";
import { useState } from "react";
import type { Product } from "./columns";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const updateProductDetails = async (updatedProduct: Product) => {
  const response = await fetch(
    `https://dummyjson.com/products/${updatedProduct.id}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: updatedProduct.title,
        price: updatedProduct.price,
        category: updatedProduct.category,
        stock: updatedProduct.stock,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to Edit product");
  }

  return response.json();
};

interface EditProductsProps {
  product: Product;
}

const EditProduct = ({ product }: EditProductsProps) => {
  const [open, setOpen] = useState(false);

  //const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(product);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: updateProductDetails,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["fetchProduct"] });
      console.log(
        "Succefully edited the product data, and invalidated the previous query!"
      );
      setOpen(false);
    },
    onError: (error) => {
      console.error("Failed to edit product details!", error);
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    // setIsSubmitting(true);
    // try {
    //   const response = await fetch(
    //     `https://dummyjson.com/products/${product.id}`,
    //     {
    //       method: "PUT",
    //       headers: { "Content-Type": "application/json" },
    //       body: JSON.stringify({
    //         title: product.title,
    //         price: product.price,
    //         category: product.category,
    //         stock: product.stock,
    //       }),
    //     }
    //   );

    //   if (!response.ok) {
    //     throw new Error("Failed to Edit product");
    //   }

    //   const newProduct = await response.json();
    //   console.log("Product Edited successfully:", newProduct);

    //   setOpen(false);

    //   onEditSuccess();
    // } catch (error) {
    //   console.error("Error submitting form:", error);
    // } finally {
    //   setIsSubmitting(false);
    // }
    mutation.mutate(formData);
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Pencil />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit} className="space-y-2">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="title">Name</Label>
              <Input
                id="title"
                name="title"
                placeholder="Mascara"
                value={formData.title}
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="price">Price</Label>
              <Input
                id="price"
                name="price"
                placeholder="$ 2.99"
                value={formData.price}
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                name="category"
                placeholder="Beauty"
                value={formData.category}
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="stock">Stock</Label>
              <Input
                id="stock"
                name="stock"
                placeholder="10"
                value={formData.stock}
                onChange={handleChange}
              />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" disabled={mutation.isPending}>
              {" "}
              {mutation.isPending ? "Editing..." : "Edit"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditProduct;
