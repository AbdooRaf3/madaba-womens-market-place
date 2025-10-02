import { redirect } from 'next/navigation'

export default function CustomerDashboardPage() {
    // For now, the main customer dashboard redirects to their orders.
    // This could be expanded into a personalized welcome page in the future.
    redirect('/dashboard/customer/orders');
}
