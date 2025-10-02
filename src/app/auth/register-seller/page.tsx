import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function RegisterSellerPage() {
  return (
    <Card className="mx-auto max-w-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Become a Seller</CardTitle>
        <CardDescription>
          Fill out the form below to register as a seller. Your account will be reviewed by an admin.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
            <Label htmlFor="name">Shop Name</Label>
            <Input id="name" placeholder="e.g. Fatima's Boutique" required />
        </div>
        <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="shop@example.com" required />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="123-456-7890" required />
            </div>
        </div>
        <div className="grid gap-2">
            <Label htmlFor="bio">Shop Bio</Label>
            <Textarea id="bio" placeholder="Tell us about your beautiful products..." required />
        </div>
        <div className="grid gap-2">
            <Label htmlFor="avatar">Shop Avatar/Logo</Label>
            <Input id="avatar" type="file" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" />
        </div>
        <Button type="submit" className="w-full">
          Register My Shop
        </Button>
      </CardContent>
      <div className="mt-4 mb-6 text-center text-sm">
        Already have an account?{" "}
        <Link href="/auth/login" className="underline text-primary">
          Sign in
        </Link>
      </div>
    </Card>
  )
}
