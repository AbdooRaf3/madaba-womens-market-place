import { mockCustomers } from "@/lib/data"
import { CustomerProfileForm } from "@/components/dashboard/customer-profile-form"

export default function CustomerProfilePage() {
  // In a real app, you would fetch the current logged-in customer's data
  const customer = mockCustomers.find(c => c.id === 'cust-1');

  if (!customer) {
    return <div>Could not find customer data.</div>
  }

  return (
    <div>
        <h1 className="text-2xl font-headline mb-4">My Profile</h1>
        <CustomerProfileForm customer={customer} />
    </div>
  )
}
