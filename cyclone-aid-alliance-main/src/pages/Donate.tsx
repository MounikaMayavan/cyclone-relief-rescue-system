import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { 
  Heart, 
  Shield, 
  Home, 
  Utensils, 
  Truck,
  DollarSign,
  Users,
  CheckCircle
} from 'lucide-react';

const Donate = () => {
  const { toast } = useToast();
  const [donationType, setDonationType] = useState('monetary');
  const [amount, setAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [donorInfo, setDonorInfo] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const predefinedAmounts = ['25', '50', '100', '250', '500', '1000'];

  const impactAreas = [
    {
      icon: Shield,
      title: 'Emergency Response',
      description: 'Fund rapid deployment teams and rescue equipment',
      cost: '$50 - Provides emergency kit for one family'
    },
    {
      icon: Home,
      title: 'Shelter & Housing',
      description: 'Temporary shelters and housing assistance',
      cost: '$100 - Provides shelter for a family of 4 for one week'
    },
    {
      icon: Utensils,
      title: 'Food & Water',
      description: 'Essential nutrition and clean water supplies',
      cost: '$25 - Provides meals for one person for a week'
    },
    {
      icon: Truck,
      title: 'Relief Distribution',
      description: 'Transportation and logistics for aid delivery',
      cost: '$200 - Funds one relief supply truck'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalAmount = amount === 'custom' ? customAmount : amount;
    
    toast({
      title: "Donation Submitted Successfully",
      description: `Thank you for your generous ${donationType} donation${finalAmount ? ` of $${finalAmount}` : ''}. Your support makes a real difference!`,
    });
    
    // Reset form
    setAmount('');
    setCustomAmount('');
    setDonorInfo({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-16">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Make a <span className="text-accent">Life-Saving</span> Donation
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Your contribution directly funds emergency response efforts, relief supplies, and recovery support 
            for families affected by cyclone disasters. Every donation counts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Donation Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Heart className="h-6 w-6 text-accent" />
                  Make Your Donation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Donation Type */}
                  <div>
                    <Label className="text-lg font-semibold mb-4 block">Donation Type</Label>
                    <RadioGroup value={donationType} onValueChange={setDonationType}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="monetary" id="monetary" />
                        <Label htmlFor="monetary">Monetary Donation</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="supplies" id="supplies" />
                        <Label htmlFor="supplies">Relief Supplies</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Amount Selection - Only for monetary donations */}
                  {donationType === 'monetary' && (
                    <div>
                      <Label className="text-lg font-semibold mb-4 block">Donation Amount</Label>
                      <div className="grid grid-cols-3 gap-3 mb-4">
                        {predefinedAmounts.map((amt) => (
                          <Button
                            key={amt}
                            type="button"
                            variant={amount === amt ? "default" : "outline"}
                            onClick={() => {setAmount(amt); setCustomAmount('');}}
                            className="h-12"
                          >
                            ${amt}
                          </Button>
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          variant={amount === 'custom' ? "default" : "outline"}
                          onClick={() => setAmount('custom')}
                        >
                          Custom Amount
                        </Button>
                        {amount === 'custom' && (
                          <div className="flex-1">
                            <Input
                              type="number"
                              placeholder="Enter amount"
                              value={customAmount}
                              onChange={(e) => setCustomAmount(e.target.value)}
                              className="w-full"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Donor Information */}
                  <div className="space-y-4">
                    <Label className="text-lg font-semibold">Donor Information</Label>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="donor-name">Full Name *</Label>
                        <Input
                          id="donor-name"
                          value={donorInfo.name}
                          onChange={(e) => setDonorInfo({...donorInfo, name: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="donor-email">Email Address *</Label>
                        <Input
                          id="donor-email"
                          type="email"
                          value={donorInfo.email}
                          onChange={(e) => setDonorInfo({...donorInfo, email: e.target.value})}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="donor-phone">Phone Number</Label>
                      <Input
                        id="donor-phone"
                        value={donorInfo.phone}
                        onChange={(e) => setDonorInfo({...donorInfo, phone: e.target.value})}
                      />
                    </div>

                    <div>
                      <Label htmlFor="donor-message">Message (Optional)</Label>
                      <Textarea
                        id="donor-message"
                        placeholder="Any special message or dedication..."
                        value={donorInfo.message}
                        onChange={(e) => setDonorInfo({...donorInfo, message: e.target.value})}
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-accent to-accent hover:opacity-90 py-6 text-lg"
                  >
                    <Heart className="mr-2 h-5 w-5" />
                    Complete Donation
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Impact & Information Sidebar */}
          <div className="space-y-6">
            
            {/* Impact Areas */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Your Impact
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {impactAreas.map((area, index) => (
                  <div key={index} className="border-l-4 border-accent pl-4 py-2">
                    <div className="flex items-center gap-2 mb-1">
                      <area.icon className="h-4 w-4 text-primary" />
                      <h4 className="font-semibold text-sm">{area.title}</h4>
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">{area.description}</p>
                    <p className="text-xs font-medium text-accent">{area.cost}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Trust Indicators */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  Secure & Transparent
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span>100% secure payment processing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span>Tax-deductible donations</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span>Detailed impact reports</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span>Transparent fund allocation</span>
                </div>
              </CardContent>
            </Card>

            {/* Recent Impact Stats */}
            <Card className="bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Recent Impact
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-center">
                  <div className="text-2xl font-bold">$125,000</div>
                  <div className="text-sm opacity-90">Raised this month</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">850</div>
                  <div className="text-sm opacity-90">Families helped</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">1,200</div>
                  <div className="text-sm opacity-90">Generous donors</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donate;