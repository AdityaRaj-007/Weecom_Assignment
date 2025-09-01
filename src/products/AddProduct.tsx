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
import { useState } from "react";
import type { Product } from "./columns";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const addProduct = async (newProduct: Omit<Product, "id">) => {
  const response = await fetch("https://dummyjson.com/products/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newProduct),
  });

  if (!response.ok) {
    throw new Error("Failed to add product!");
  }

  return response.json();
};

const AddProduct = () => {
  const [open, setOpen] = useState(false);

  //const [isSubmitting, setIsSubmitting] = useState(false);
  const [product, setProduct] = useState({
    title: "",
    price: "",
    category: "",
    stock: "",
  });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: addProduct,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["fetchProduct"] });
      console.log(
        "Product added successfully, invalidated the old fetch product query"
      );
      setOpen(false);
    },
    onError: (error) => {
      console.error("Error in adding product!!", error);
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    //setIsSubmitting(true);
    // try {
    //   const response = await fetch("https://dummyjson.com/products/add", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({
    //       title: product.title,
    //       price: product.price,
    //       category: product.category,
    //       stock: product.stock,
    //     }),
    //   });

    //   if (!response.ok) {
    //     throw new Error("Failed to add product");
    //   }

    //   const newProduct = await response.json();
    //   console.log("Product added successfully:", newProduct);

    //   setOpen(false);

    //   onAddSuccess();
    // } catch (error) {
    //   console.error("Error submitting form:", error);
    // } finally {
    //   setIsSubmitting(false);
    // }
    mutation.mutate({
      title: product.title,
      price: Number(product.price),
      category: product.category,
      stock: Number(product.stock),
    });
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Add Product</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit} className="space-y-2">
          <DialogHeader>
            <DialogTitle>Add Product</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="title">Name</Label>
              <Input
                id="title"
                name="title"
                placeholder="Mascara"
                value={product.title}
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="price">Price</Label>
              <Input
                id="price"
                name="price"
                placeholder="$ 2.99"
                value={product.price}
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                name="category"
                placeholder="Beauty"
                value={product.category}
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="stock">Stock</Label>
              <Input
                id="stock"
                name="stock"
                placeholder="10"
                value={product.stock}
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
              {mutation.isPending ? "Adding..." : "Add"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddProduct;
