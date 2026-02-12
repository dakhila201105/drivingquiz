import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Plus, Car, AlertCircle, Trash2 } from 'lucide-react';
import UserCard from '@/components/UserCard';
import { storageUtils } from '@/lib/storage';
import { User } from '@/types/quiz';

export default function Index() {
  const [users, setUsers] = useState<User[]>([]);
  const [newUsername, setNewUsername] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    const loadedUsers = storageUtils.getUsers();
    setUsers(loadedUsers);
  };

  const handleCreateUser = () => {
    setError('');
    if (!newUsername.trim()) {
      setError('Please enter a username');
      return;
    }

    if (users.some(u => u.username.toLowerCase() === newUsername.toLowerCase())) {
      setError('Username already exists');
      return;
    }

    const newUser = storageUtils.createUser(newUsername.trim());
    if (newUser) {
      loadUsers();
      setNewUsername('');
      setDialogOpen(false);
      navigate('/quiz', { state: { userId: newUser.id } });
    } else {
      setError('Maximum number of users (12) reached');
    }
  };

  const handleSelectUser = (userId: string) => {
    const user = storageUtils.getUserById(userId);
    if (user) {
      user.lastAccessed = new Date().toISOString();
      storageUtils.saveUser(user);
      navigate('/quiz', { state: { userId } });
    }
  };

  const handleDeleteUser = (userId: string) => {
    if (confirm('Are you sure you want to delete this user? All progress will be lost.')) {
      storageUtils.deleteUser(userId);
      loadUsers();
    }
  };

  const handleClearAllData = () => {
    if (confirm('Are you sure you want to delete ALL users and data? This cannot be undone.')) {
      storageUtils.clearAllData();
      loadUsers();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-full">
                <Car className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Indian Driving Rules Quiz
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Master Indian driving laws through 15 challenging levels across rules, symbols, and emergency situations
            </p>
          </div>

          {/* Info Card */}
          <Card className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-200 dark:border-blue-800">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">15</p>
                  <p className="text-sm text-muted-foreground">Total Levels</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">3</p>
                  <p className="text-sm text-muted-foreground">Categories</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">75</p>
                  <p className="text-sm text-muted-foreground">Questions</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Users Section */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold">
                Your Progress ({users.length}/12)
              </h2>
              <div className="flex gap-2">
                {users.length > 0 && (
                  <Button
                    variant="outline"
                    onClick={handleClearAllData}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear All Data
                  </Button>
                )}
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger asChild>
                    <Button disabled={users.length >= 12}>
                      <Plus className="h-4 w-4 mr-2" />
                      New User
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Create New User</DialogTitle>
                      <DialogDescription>
                        Enter a username to start your driving quiz journey
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 pt-4">
                      <div className="space-y-2">
                        <Label htmlFor="username">Username</Label>
                        <Input
                          id="username"
                          placeholder="Enter your name"
                          value={newUsername}
                          onChange={(e) => setNewUsername(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleCreateUser()}
                        />
                      </div>
                      {error && (
                        <Alert variant="destructive">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>{error}</AlertDescription>
                        </Alert>
                      )}
                      <Button onClick={handleCreateUser} className="w-full">
                        Create User
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            {users.length === 0 ? (
              <Card>
                <CardHeader>
                  <CardTitle>No Users Yet</CardTitle>
                  <CardDescription>
                    Create a new user to start learning Indian driving rules
                  </CardDescription>
                </CardHeader>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {users.map((user) => (
                  <UserCard
                    key={user.id}
                    user={user}
                    onSelect={() => handleSelectUser(user.id)}
                    onDelete={() => handleDeleteUser(user.id)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Categories Info */}
          <div className="grid md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Rules & Regulations</CardTitle>
                <CardDescription>5 levels of driving laws and rules</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Traffic Symbols</CardTitle>
                <CardDescription>5 levels of sign recognition</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Emergency Situations</CardTitle>
                <CardDescription>5 levels of crisis management</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}