import type { ColumnDef } from "@tanstack/react-table";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Pencil } from "lucide-react";
import EditProduct from "./EditProduct";

export type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  stock: number;
};

export const columns: ColumnDef<Product>[] = [
  {
    accessorKey: "title",
    header: () => (
      <div className="text-center text-white justify-between font-medium">
        Title
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-center justify-between">{row.getValue("title")}</div>
    ),
  },
  {
    accessorKey: "price",
    header: () => (
      <div className="text-center text-white justify-between font-medium">
        Price
      </div>
    ),
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("price"));
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount);

      return <div className="text-center justify-between">{formatted}</div>;
    },
  },
  {
    accessorKey: "category",
    header: () => (
      <div className="text-center text-white justify-between">Category</div>
    ),
    cell: ({ row }) => {
      return (
        <div className="text-center justify-between">
          {row.getValue("category")}
        </div>
      );
    },
  },
  {
    accessorKey: "stock",
    header: () => (
      <div className="text-center text-white justify-between">Stock</div>
    ),
    cell: ({ row }) => (
      <div className="text-center justify-between">{row.getValue("stock")}</div>
    ),
  },
];
