import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-2xl font-bold flex items-center gap-2 mb-4">
              <span className="text-blue-500">mamlaa</span>.com
            </Link>
            <p className="text-slate-400 max-w-xs">
              Redefining Legal Trust in Bangladesh. Connecting citizens with verified legal professionals.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/problem" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Problem
                </Link>
              </li>
              <li>
                <Link href="/solution" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Solution
                </Link>
              </li>
              <li>
                <Link href="/market" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Market
                </Link>
              </li>
              <li>
                <Link href="/product" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Product
                </Link>
              </li>
              <li>
                <Link href="/financials" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Financials
                </Link>
              </li>
              <li>
                <Link href="/timeline" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Timeline
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Team
                </Link>
              </li>
              <li>
                <Link href="/investment-ask" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Investment Ask
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-slate-400">
                <Mail className="h-5 w-5 text-blue-500" />
                <a href="mailto:support@mamlaa.com" className="hover:text-white transition-colors">
                  support@mamlaa.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Phone className="h-5 w-5 text-blue-500" />
                <span>+880 1XXX-XXXXXX</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <MapPin className="h-5 w-5 text-blue-500" />
                <span>Dhaka, Bangladesh</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">© {new Date().getFullYear()} mamlaa.com. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="text-slate-500 hover:text-white text-sm">
              Privacy Policy
            </Link>
            <Link href="#" className="text-slate-500 hover:text-white text-sm">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
