import { Linkedin, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"

const team = [
  {
    name: "Zubaeerul Islam",
    role: "Chief Executive Officer",
    bio: "A portfolio management, fintech product & machine learning specialist with 7 years of experience at major financial institutions. He specializes in financial planning, automation, and analytics, having successfully managed multi-billion dollar portfolio.",
    image: "/images/zubaeerul-20islam.jpeg",
    linkedin: "https://www.linkedin.com/in/zubaeer/",
  },
  {
    name: "Mir Jamiur Rahman",
    role: "Chief of Strategy",
    bio: "A strategy and analytics expert with 9 years of experience spanning bank, venture capital, and startups. His expertise lies in strategic planning, risk portfolio management, and scaling business operations through data-driven insights.",
    image: "/images/mir-20jamiur-20rahman.jpeg",
    linkedin: "https://www.linkedin.com/in/jamiur/",
  },
  {
    name: "Anil Wasif",
    role: "Chief of Research & Innovation",
    bio: "A socio-economic policy leader with a decade of experience in the public policy. As a co-founder of the social impact nonprofit BacharLorai Global, he brings deep expertise in strategy and social innovation.",
    image: "/images/anil-20wasif.png",
    linkedin: "https://www.linkedin.com/in/anilwasif/",
  },
  {
    name: "Farhim Zaman",
    role: "Chief Technology Officer",
    bio: "A Cyber Security specialist with over 7 years of experience in one of the Big 4 consulting firms in USA. He specializes in IT compliance, secure infrastructure, and digital risk management, ensuring the platform's security and scalability.",
    image: "/images/farhim-20zaman.jpeg",
    linkedin: "https://www.linkedin.com/in/farhim-zaman/",
  },
  {
    name: "Sajjadul Ferdous",
    role: "Chief Operating Officer",
    bio: "An operations specialist with a diverse track record of founding and scaling organizations. He has extensive experience in HR, administration, and managing complex operational workflows across different sectors.",
    image: "/images/sajjadul-20ferdous.png",
    linkedin: "https://www.linkedin.com/in/muhammad-sajjadul-ferdous-08554b218/",
  },
]

export function Team() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Meet the Team</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A diverse team of experts in socio-economic policy, Artificial Intelligence, technology, and automation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {team.map((member) => (
            <Card
              key={member.name}
              className="group border-slate-200 overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-6 text-center">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-sm group-hover:border-blue-100 transition-colors duration-300">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    width={128}
                    height={128}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h3>
                <div className="text-blue-600 font-medium text-sm mb-4">{member.role}</div>
                <p className="text-slate-600 text-sm mb-6">{member.bio}</p>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="gap-2 text-slate-600 bg-transparent group-hover:text-blue-600 group-hover:border-blue-200 transition-colors"
                >
                  <Link href={member.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
