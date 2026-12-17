import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Heart, Users, Target } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Shield,
      title: 'Protection First',
      description: 'Our primary mission is to protect lives and ensure safety during cyclone emergencies.'
    },
    {
      icon: Heart,
      title: 'Compassionate Care', 
      description: 'We provide relief with empathy, understanding the trauma and challenges faced by affected communities.'
    },
    {
      icon: Users,
      title: 'Community Unity',
      description: 'We bring together volunteers, donors, and organizations to create a strong support network.'
    },
    {
      icon: Target,
      title: 'Rapid Response',
      description: 'Our trained teams are ready to deploy quickly when cyclones threaten communities.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About Our Mission
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Rescue & Relief: Standing Strong Against Cyclone is a dedicated organization committed to 
            providing emergency response, relief services, and community support during cyclone disasters.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="mb-16">
          <Card className="bg-primary text-primary-foreground">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-2xl md:text-3xl">Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-lg leading-relaxed">
                To provide immediate, effective, and compassionate emergency response during cyclone disasters, 
                while building resilient communities through preparedness training, relief coordination, 
                and long-term recovery support.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Our Story */}
        <div className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in response to increasing cyclone threats in vulnerable coastal regions, 
                  our organization began as a grassroots movement of concerned citizens who witnessed 
                  firsthand the devastating impact of these natural disasters.
                </p>
                <p>
                  What started as a small volunteer group has grown into a comprehensive relief organization 
                  with trained emergency responders, established partnerships with local authorities, 
                  and a network of volunteers ready to mobilize at a moment's notice.
                </p>
                <p>
                  Today, we've helped thousands of families during cyclone emergencies, providing everything 
                  from immediate rescue services to long-term recovery support, ensuring no one faces 
                  these disasters alone.
                </p>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-accent-light to-accent p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-accent-foreground mb-4">By the Numbers</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-foreground">10,000+</div>
                  <div className="text-sm text-accent-foreground/80">People Rescued</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-foreground">500+</div>
                  <div className="text-sm text-accent-foreground/80">Volunteers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-foreground">24/7</div>
                  <div className="text-sm text-accent-foreground/80">Emergency Line</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-foreground">15+</div>
                  <div className="text-sm text-accent-foreground/80">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Our Values */}
        <div>
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="bg-primary p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <value.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;