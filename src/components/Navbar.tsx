import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

import Container from './ui/Container'
import { navigation } from '../data/navigation'

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `text-sm font-medium transition-colors ${isActive
            ? 'text-accent'
            : 'text-secondary hover:text-accent'
        }`

    return (
        <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-md">
            <Container>
                <nav
                    aria-label="Main navigation"
                    className="flex h-20 items-center justify-between"
                >
                    {/* Brand */}
                    <NavLink
                        to="/"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3"
                    >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary font-bold text-white">
                            AI
                        </div>

                        <div>
                            <p className="text-base font-bold text-primary">
                                Portfolio
                            </p>

                            <p className="text-xs text-secondary">
                                Research & Engineering
                            </p>
                        </div>
                    </NavLink>

                    {/* Desktop navigation */}
                    <div className="hidden items-center gap-6 lg:flex">
                        {navigation.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === '/'}
                                className={linkClass}
                            >
                                {item.name}
                            </NavLink>
                        ))}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        type="button"
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isOpen}
                        aria-controls="mobile-navigation"
                        onClick={() => setIsOpen(!isOpen)}
                        className="rounded-lg p-2 text-primary hover:bg-slate-100 lg:hidden"
                    >
                        {isOpen ? <X size={26} /> : <Menu size={26} />}
                    </button>
                </nav>

                {/* Mobile navigation */}
                {isOpen && (
                    <div
                        id="mobile-navigation"
                        className="border-t border-border py-4 lg:hidden"
                    >
                        <div className="flex flex-col gap-1">
                            {navigation.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end={item.path === '/'}
                                    onClick={() => setIsOpen(false)}
                                    className={({ isActive }) =>
                                        `rounded-lg px-4 py-3 text-sm font-medium ${isActive
                                            ? 'bg-blue-50 text-accent'
                                            : 'text-secondary hover:bg-slate-100'
                                        }`
                                    }
                                >
                                    {item.name}
                                </NavLink>
                            ))}
                        </div>
                    </div>
                )}
            </Container>
        </header>
    )
}