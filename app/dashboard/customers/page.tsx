import { Metadata } from "next";
import CustomersTable from "@/app/ui/customers/table";
import { fetchFilteredCustomers } from "@/app/lib/data";
import Pagination from "@/app/ui/invoices/pagination";

export const metadata: Metadata = {
  title: "Customers ",
};

export default async function Page(props: { searchParams?: Promise<{ query?: string; page?: string }> }) {
  async function getData() {
    const searchParams = await props.searchParams;
    const customers = await fetchFilteredCustomers( searchParams?.query || "" );
    return customers;
  }
  const customers = await getData();
  return (
    <>
      <CustomersTable customers={customers} />
      <Pagination totalPages={1} />
    </>
  );
}
