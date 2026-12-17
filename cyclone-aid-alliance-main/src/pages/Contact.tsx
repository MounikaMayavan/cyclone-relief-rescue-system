import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle,
  AlertTriangle,
  Users,
  HeartHandshake
} from 'lucide-react';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    category: '',
    message: '',
    urgent: false
  });

  const contactMethods = [
    {
      icon: Phone,
      title: 'Emergency Hotline',
      details: '1-800-CYCLONE (24/7)',
      description: 'Immediate emergency assistance',
      className: 'bg-destructive text-destructive-foreground'
    },
    {
      icon: Phone,
      title: 'General Inquiries',
      details: '(555) 123-HELP',
      description: 'Mon-Fri: 8AM-6PM',
      className: 'bg-primary text-primary-foreground'
    },
    {
      icon: Mail,
      title: 'Email Support',
      details: 'help@rescuerelief.org',
      description: 'Response within 24 hours',
      className: 'bg-secondary text-secondary-foreground'
    },
    {
      icon: MapPin,
      title: 'Headquarters',
      details: '123 Relief Drive, Safety City, SC 12345',
      description: 'Visit by appointment only',
      className: 'bg-muted text-muted-foreground'
    }
  ];

  const categories = [
    'Emergency Assistance',
    'Volunteer Opportunities',
    'Donation Inquiry',
    'Partnership Proposal',
    'Media & Press',
    'General Question',
    'Feedback'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent Successfully",
      description: formData.category === 'Emergency Assistance' 
        ? "Your emergency request has been prioritized. We'll contact you immediately."
        : "Thank you for contacting us. We'll respond within 24 hours.",
    });
    
    // Reset form
    setFormData({
      name: '', email: '', phone: '', subject: '', category: '', message: '', urgent: false
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-16">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Contact Us
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Whether you need emergency assistance, want to volunteer, or have questions about our services, 
            we're here to help. Reach out to us through any of the channels below.
          </p>
        </div>

        {/* Emergency Alert */}
        <Card className="mb-8 bg-destructive text-destructive-foreground">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <AlertTriangle className="h-8 w-8" />
              <div>
                <h3 className="text-lg font-semibold mb-1">Life-Threatening Emergency?</h3>
                <p className="mb-2">Call our 24/7 emergency hotline immediately: <strong>1-800-CYCLONE</strong></p>
                <p className="text-sm opacity-90">For non-life-threatening situations, use the contact form below.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <MessageCircle className="h-6 w-6 text-primary" />
                  Send Us a Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Personal Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="contact-name">Full Name *</Label>
                      <Input
                        id="contact-name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="contact-email">Email Address *</Label>
                      <Input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="contact-phone">Phone Number</Label>
                      <Input
                        id="contact-phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label>Category *</Label>
                      <Select onValueChange={(value) => setFormData({...formData, category: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select inquiry type" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="contact-subject">Subject *</Label>
                    <Input
                      id="contact-subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="contact-message">Message *</Label>
                    <Textarea
                      id="contact-message"
                      placeholder="Please provide details about your inquiry..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      required
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className={`w-full py-6 text-lg ${
                      formData.category === 'Emergency Assistance' 
                        ? 'bg-destructive hover:bg-destructive/90' 
                        : 'bg-gradient-to-r from-primary to-primary hover:opacity-90'
                    }`}
                  >
                    {formData.category === 'Emergency Assistance' ? (
                      <>
                        <AlertTriangle className="mr-2 h-5 w-5" />
                        Submit Emergency Request
                      </>
                    ) : (
                      <>
                        <MessageCircle className="mr-2 h-5 w-5" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information Sidebar */}
          <div className="space-y-6">
            
            {/* Contact Methods */}
            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <Card key={index} className={method.className}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <method.icon className="h-5 w-5 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm mb-1">{method.title}</h4>
                        <p className="text-sm font-medium mb-1">{method.details}</p>
                        <p className="text-xs opacity-80">{method.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Office Hours */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Clock className="h-5 w-5" />
                  Office Hours
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Emergency Line:</span>
                  <span className="font-semibold text-destructive">24/7</span>
                </div>
                <div className="flex justify-between">
                  <span>General Office:</span>
                  <span>Mon-Fri, 8AM-6PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Volunteer Coordination:</span>
                  <span>Mon-Sat, 9AM-5PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Weekend Support:</span>
                  <span>Sat-Sun, 10AM-4PM</span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <Users className="mr-2 h-4 w-4" />
                  Volunteer Sign-Up
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <HeartHandshake className="mr-2 h-4 w-4" />
                  Make a Donation
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Report Emergency
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;