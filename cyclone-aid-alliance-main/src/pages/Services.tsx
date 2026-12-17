import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { 
  Shield, 
  Phone, 
  Truck, 
  Home, 
  Users, 
  HeartHandshake,
  MapPin,
  Clock,
  PhoneCall
} from 'lucide-react';

const Services = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    skills: '',
    availability: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Volunteer Registration Submitted",
      description: "Thank you for your interest! We'll contact you soon with next steps.",
    });
    setFormData({ name: '', email: '', phone: '', skills: '', availability: '', message: '' });
  };

  const services = [
    {
      icon: Shield,
      title: 'Emergency Response',
      description: 'Immediate rescue and evacuation services during cyclone threats.',
      details: ['24/7 Emergency hotline', 'Rapid deployment teams', 'Search and rescue operations']
    },
    {
      icon: Truck,
      title: 'Relief Distribution',
      description: 'Essential supplies and resources delivered to affected areas.',
      details: ['Food and water distribution', 'Medical supplies', 'Emergency shelter materials']
    },
    {
      icon: Home,
      title: 'Shelter Services',
      description: 'Temporary housing and shelter coordination for displaced families.',
      details: ['Emergency shelter setup', 'Family reunification', 'Safe accommodation']
    },
    {
      icon: HeartHandshake,
      title: 'Support Services',
      description: 'Emotional and psychological support for disaster survivors.',
      details: ['Trauma counseling', 'Community support groups', 'Recovery planning']
    }
  ];

  const emergencyContacts = [
    { title: 'Emergency Rescue', number: '911-RESCUE', description: 'Immediate emergency assistance' },
    { title: 'Relief Coordination', number: '1-800-RELIEF', description: 'Relief supplies and shelter' },
    { title: 'Volunteer Hotline', number: '1-800-HELP-US', description: 'Volunteer coordination' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-16">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Services & Support
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive cyclone relief services designed to protect lives, provide immediate assistance, 
            and support long-term recovery for affected communities.
          </p>
        </div>

        {/* Emergency Contacts */}
        <div className="mb-16">
          <Card className="bg-destructive text-destructive-foreground">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Phone className="h-6 w-6" />
                Emergency Contacts - Available 24/7
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {emergencyContacts.map((contact, index) => (
                  <div key={index} className="text-center">
                    <h3 className="font-semibold text-lg mb-2">{contact.title}</h3>
                    <div className="text-2xl font-bold mb-1">{contact.number}</div>
                    <p className="text-sm opacity-90">{contact.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Services Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Relief Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="bg-primary p-3 rounded-lg">
                      <service.icon className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Volunteer Registration */}
        <div>
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <div className="bg-primary p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl">Become a Volunteer</CardTitle>
              <p className="text-muted-foreground">
                Join our team of dedicated volunteers and help make a difference during cyclone emergencies.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="skills">Skills & Experience</Label>
                  <Textarea
                    id="skills"
                    placeholder="Tell us about relevant skills, certifications, or experience..."
                    value={formData.skills}
                    onChange={(e) => setFormData({...formData, skills: e.target.value})}
                  />
                </div>

                <div>
                  <Label>Availability</Label>
                  <Select onValueChange={(value) => setFormData({...formData, availability: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your availability" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full-time">Full-time during emergencies</SelectItem>
                      <SelectItem value="part-time">Part-time/Weekends</SelectItem>
                      <SelectItem value="on-call">On-call basis</SelectItem>
                      <SelectItem value="training">Training and preparation only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="message">Additional Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Any additional information or questions..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </div>

                <Button type="submit" className="w-full bg-gradient-to-r from-primary to-primary hover:opacity-90">
                  Register as Volunteer
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Services;