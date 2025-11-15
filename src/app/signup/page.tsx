import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ApexLogo } from '@/components/icons';

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4 font-body">
      <div className="w-full max-w-md">
        <Card className="border-2 shadow-lg">
          <CardHeader className="text-center space-y-2">
            <div className="mb-4 flex justify-center">
              <ApexLogo className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-3xl font-bold">
              Create an Account
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Join Apex Social to elevate your social media strategy.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" action="/dashboard">
               <div className="space-y-2">
                <Label htmlFor="fullname">Full Name</Label>
                <Input id="fullname" type="text" placeholder="John Doe" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="name@example.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required />
              </div>
              <Button type="submit" className="w-full font-semibold text-base py-6">
                Create Account
              </Button>
            </form>
            <div className="mt-6 text-center text-sm">
              Already have an account?{' '}
              <Link href="/login" className="font-semibold text-accent hover:underline">
                Login
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
