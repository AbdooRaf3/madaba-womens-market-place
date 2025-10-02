import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LoginPage() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Login</CardTitle>
        <CardDescription>
          Enter your email below to login to your account.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Button variant="outline" className="w-full">
          <svg className="mr-2 h-4 w-4" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.611 20.083H42V20h-2.111v.083h-1.5v-1.5h-3.09v-3.09h-3.09v-1.5h-2.111v-1.5H20v-1.5h-1.5v-3.09h-3.09V20h-2.111v1.5h-1.5v3.09h-3.09v3.09h-3.09v1.5H20v1.5h1.5v3.09h3.09v3.09h3.09v1.5h2.111v1.5H43.611v-1.5h-1.5v-3.09h-3.09v-3.09h-3.09v-1.5h2.111V20h1.5v-1.5z"/>
            <path fill="#FF3D00" d="M6.306 14.694l6.571 6.571-6.571 6.571-4.243-4.243z"/>
            <path fill="#4CAF50" d="M24 4.481V20h15.519L24 4.481z"/>
            <path fill="#1976D2" d="M43.611 20.083L24 4.481V20h19.611z"/>
            <path fill="#2196F3" d="M43.611 20.083H24v15.519L43.611 20.083z"/>
          </svg>
          Sign in with Google
        </Button>
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="m@example.com" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" required />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button className="w-full">Sign in</Button>
        <div className="text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/auth/register" className="underline text-primary">
            Sign up
          </Link>
        </div>
        <div className="text-sm text-muted-foreground">
          Are you a seller?{" "}
          <Link href="/auth/register-seller" className="underline text-primary">
            Register here
          </Link>
        </div>
      </CardFooter>
    </Card>
  )
}
