import Link from "next/link"
import { FaceFrownIcon } from "@heroicons/react/24/outline"
export default function NotFound() {
    return (
        <main>
            <h2>Invoice not found</h2>
            <FaceFrownIcon className="h-6 w-6 text-gray-500" />
            <Link href="/dashboard/invoices">Go back to invoices</Link>
        </main>
    )
}