"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Award, Users, TrendingUp } from "lucide-react";
import { useState, useEffect } from "react";

interface CountingCardProps {
  icon: React.ElementType;
  title: string;
  endValue: number;
  suffix?: string;
  color: string;
  description: string;
}

const CountingCard: React.FC<CountingCardProps> = ({
  icon: Icon,
  title,
  endValue,
  suffix = "",
  color,
  description,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = endValue / steps;
    const stepDuration = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= endValue) {
        setCount(endValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [endValue]);

  return (
    <Card className="group hover:shadow-2xl transition-all duration-300 backdrop-blur-sm bg-neutral-900/50 border-neutral-700/50 hover:border-neutral-300">
      <CardContent className="p-6 flex flex-col justify-center items-center text-center h-full">
        <Icon
          className={`w-12 h-12 ${color} mb-4 group-hover:scale-110 transition-transform`}
        />
        <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-neutral-300 to-neutral-300 bg-clip-text text-transparent">
          {count}
          {suffix}
        </div>
        <h3 className="font-semibold text-lg mb-2 text-neutral-300">{title}</h3>
        <p className="text-sm text-neutral-200/80 leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  );
};

const About = () => {
  return (
    <div className="min-h-screen py-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-800">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-neutral-300/20 to-neutral-300/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-neutral-700/15 to-neutral-700/15 rounded-full blur-lg animate-pulse delay-1000"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-r from-neutral-300/10 to-neutral-300/10 rounded-full blur-2xl animate-pulse delay-2000"></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-gradient-to-r from-neutral-300/20 to-neutral-300/20 rounded-full blur-xl animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-neutral-300 to-neutral-300 bg-clip-text text-transparent">
              About HK Roast Dynasty
            </span>
          </h1>
          <p className="text-xl text-neutral-200/80 max-w-3xl mx-auto leading-relaxed">
            Welcome to HK Roast Dynasty, where authentic Chinese flavors meet
            modern dining. Our passion for Chinese cuisine drives us to bring
            you the most delicious and traditional dishes with a contemporary
            twist.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-neutral-300 to-neutral-300 bg-clip-text text-transparent">
              Our Story
            </h2>
            <div className="space-y-4 text-lg text-neutral-200/80 leading-relaxed">
              <p>
                Founded in 2025, HK Roast Dynasty began as a small family dream
                to share the authentic flavors of Japan with our community. What
                started as a humble kitchen has grown into a beloved dining
                destination for Chinese food enthusiasts.
              </p>
              <p>
                Our name "Roast Dynasty" represents the essence of chicken and
                unity in Chinese culture - the warm, welcoming feeling we want
                every guest to experience, like being invited into a traditional
                Chinese izakaya where food is prepared with love and served with
                pride.
              </p>
              <p>
                Every dish on our menu tells a story of Chinese culinary
                heritage, passed down through generations and perfected by our
                dedicated chefs who trained in Tokyo and bring authentic
                techniques to every meal.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <CountingCard
              icon={Heart}
              title="Dishes Served"
              endValue={5000}
              suffix="+"
              color="text-neutral-300"
              description="Meals prepared with love and passion"
            />

            <CountingCard
              icon={Award}
              title="Awards Won"
              endValue={12}
              color="text-neutral-300"
              description="Recognition for authentic Chinese cuisine"
            />

            <CountingCard
              icon={Users}
              title="Happy Customers"
              endValue={2500}
              suffix="+"
              color="text-white"
              description="Satisfied guests and counting"
            />

            <CountingCard
              icon={TrendingUp}
              title="Growth Rate"
              endValue={95}
              suffix="%"
              color="text-white"
              description="Year-over-year customer satisfaction"
            />
          </div>
        </div>

        <div className="bg-gradient-to-r from-neutral-700/20 via-neutral-700/20 to-neutral-700/20 backdrop-blur-sm rounded-2xl p-8 md:p-12 mb-16 border border-neutral-700/50">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-neutral-300 to-neutral-300 bg-clip-text text-transparent">
              Our Mission
            </h2>
            <p className="text-xl text-neutral-200/80 max-w-3xl mx-auto leading-relaxed">
              To bring authentic Chinese flavors to your table while creating a
              warm, welcoming atmosphere where every meal becomes a memorable
              experience. We believe in preserving traditional Chinese cooking
              methods while embracing innovation to delight modern palates.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="backdrop-blur-sm bg-neutral-900/50 rounded-xl p-6 border border-neutral-700/50">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-neutral-300 to-neutral-300 bg-clip-text text-transparent">
              Our Values
            </h3>
            <ul className="space-y-3 text-neutral-200/80">
              <li className="flex items-start">
                <span className="text-neutral-300 mr-2 text-xl">•</span>
                <span>
                  <strong className="text-neutral-300">Authenticity:</strong>{" "}
                  Using traditional Chinese recipes and cooking methods
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-neutral-300 mr-2 text-xl">•</span>
                <span>
                  <strong className="text-neutral-300">Quality:</strong>{" "}
                  Sourcing the finest ingredients for every dish
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-neutral-300 mr-2 text-xl">•</span>
                <span>
                  <strong className="text-neutral-300">Community:</strong>{" "}
                  Creating a welcoming space for all cultures to enjoy Chinese
                  food
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-neutral-300 mr-2 text-xl">•</span>
                <span>
                  <strong className="text-neutral-300">Innovation:</strong>{" "}
                  Respecting tradition while embracing modern techniques
                </span>
              </li>
            </ul>
          </div>

          <div className="backdrop-blur-sm bg-neutral-900/50 rounded-xl p-6 border border-neutral-700/50">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-neutral-300 to-neutral-300 bg-clip-text text-transparent">
              What Makes Us Special
            </h3>
            <ul className="space-y-3 text-neutral-200/80">
              <li className="flex items-start">
                <span className="text-neutral-300 mr-2 text-xl">•</span>
                <span>
                  Fresh yakitori grilled daily in-house using family recipes
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-neutral-300 mr-2 text-xl">•</span>
                <span>
                  Premium Chinese chicken for our signature yakitori dishes
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-neutral-300 mr-2 text-xl">•</span>
                <span>
                  Vegetarian and vegan options without compromising flavor
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-neutral-300 mr-2 text-xl">•</span>
                <span>
                  Traditional Chinese table setting and dining experience
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-neutral-300 to-neutral-300 bg-clip-text text-transparent">
            Meet Our Team
          </h2>
          <div className="max-w-6xl mx-auto">
            <Card className="overflow-hidden backdrop-blur-sm bg-neutral-900/50 border-neutral-700/50 py-0">
              <CardContent className="p-0">
                <img
                  src="/ourteam.jpg"
                  alt="HK Roast Dynasty Team"
                  className="w-full h-[500px] object-cover"
                />
              </CardContent>
            </Card>
            <p className="text-neutral-200/80 mt-4 text-lg">
              Our dedicated team bringing authentic Chinese flavors to your
              table
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
