'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// IMPORTANT: This is a very simple password protection for demonstration purposes.
// For a production application, you should use a proper authentication system.
const CORRECT_PASSWORD = 'password123';

export function PasswordProtect({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const { toast } = useToast();

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === CORRECT_PASSWORD) {
      setIsAuthenticated(true);
      toast({
        title: 'Access Granted',
        description: 'You can now manage inventory items.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Access Denied',
        description: 'The password you entered is incorrect.',
      });
      setPassword('');
    }
  };

  if (isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className="flex justify-center items-center py-12">
        <Card className="w-full max-w-md">
        <CardHeader className="text-center">
            <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
                <Lock className="w-6 h-6 text-primary" />
            </div>
            <CardTitle className="mt-4">Protected Area</CardTitle>
            <CardDescription>
            Please enter the password to manage inventory items.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <Input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="text-center"
            />
            <Button type="submit" className="w-full">
                Unlock
            </Button>
            </form>
        </CardContent>
        </Card>
    </div>
  );
}
