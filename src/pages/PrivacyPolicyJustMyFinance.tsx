import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield } from 'lucide-react';
import { MainLayout } from '../layouts/MainLayout';

export const PrivacyPolicyJustMyFinance: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <MainLayout>
            <div className="container mx-auto px-6 py-12 md:py-20 max-w-4xl">
                {/* Sticky Top Bar */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="sticky top-20 z-10 bg-white/80 backdrop-blur-md py-4 px-6 rounded-2xl border-b border-slate-100 mb-8 flex items-center justify-between shadow-sm"
                >
                    <Link to="/projects/just-my-finance" className="inline-flex items-center gap-2 text-game-muted hover:text-game-primary transition-colors font-medium">
                        <ArrowLeft size={20} />
                        Back to Project
                    </Link>
                    <h1 className="text-lg font-bold text-game-text">Privacy Policy</h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <Shield className="text-game-primary h-8 w-8" />
                        <h1 className="text-3xl md:text-4xl font-bold text-game-text">Privacy Policy</h1>
                    </div>

                    <div className="text-game-muted mb-8 pb-8 border-b border-slate-100">
                        <p className="font-semibold text-game-text">App: Just My Finance</p>
                        <p>Last Updated: 15-02-2026</p>
                    </div>

                    <div className="prose prose-slate max-w-none text-game-muted">
                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-game-text mb-4">1. Introduction</h2>
                            <p>Just My Finance ("the App") is a privacy-first personal finance management application designed to help users track expenses, manage accounts, and analyze financial activity.</p>
                            <p>Your privacy is extremely important to us. This Privacy Policy explains how the App collects, uses, and protects your information.</p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-game-text mb-4">2. Data Collection Overview</h2>
                            <p>Just My Finance follows a local-first architecture.</p>
                            <ul className="list-disc pl-5 space-y-2 mt-2">
                                <li>✔ All financial data is stored locally on your device.</li>
                                <li>✔ No financial data is stored on our servers.</li>
                                <li>✔ No user data is sold or shared with third parties.</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-game-text mb-4">3. Permissions We Request</h2>

                            <h3 className="text-lg font-bold text-game-text mt-4 mb-2">📩 SMS Permission (READ_SMS)</h3>
                            <p>The App may request permission to read SMS messages to:</p>
                            <ul className="list-disc pl-5 mt-2">
                                <li>Detect financial transaction alerts</li>
                                <li>Identify debit/credit transactions</li>
                                <li>Extract amount, merchant name, bank name, and last 4 digits</li>
                            </ul>
                            <div className="bg-yellow-50 p-4 rounded-xl mt-4 border border-yellow-100">
                                <p className="font-semibold text-yellow-800">Important:</p>
                                <ul className="list-disc pl-5 text-yellow-700 text-sm mt-1">
                                    <li>SMS data is processed locally on your device.</li>
                                    <li>SMS content is NOT uploaded to any server.</li>
                                    <li>Users must manually confirm transactions before saving.</li>
                                </ul>
                            </div>

                            <h3 className="text-lg font-bold text-game-text mt-6 mb-2">📧 Gmail Access (Optional)</h3>
                            <p>If enabled by the user, the App may access Gmail to:</p>
                            <ul className="list-disc pl-5 mt-2">
                                <li>Detect financial transaction notifications</li>
                                <li>Extract transaction-related details</li>
                            </ul>
                            <div className="bg-blue-50 p-4 rounded-xl mt-4 border border-blue-100">
                                <p className="font-semibold text-blue-800">Important:</p>
                                <ul className="list-disc pl-5 text-blue-700 text-sm mt-1">
                                    <li>Gmail data is processed locally.</li>
                                    <li>No email content is stored externally.</li>
                                    <li>Gmail access is optional and can be revoked anytime.</li>
                                </ul>
                            </div>

                            <h3 className="text-lg font-bold text-game-text mt-6 mb-2">📂 Storage Access</h3>
                            <p>Used for:</p>
                            <ul className="list-disc pl-5 mt-2">
                                <li>Local database storage</li>
                                <li>Backup and restore (if enabled)</li>
                            </ul>
                            <p className="mt-2">No files are accessed outside app-related storage.</p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-game-text mb-4">4. Financial Data Handling</h2>
                            <p>All financial data including Account, Transactions, Recurring payments, Loan records, Categories and tags is stored securely in a local database on the user’s device.</p>
                            <p className="mt-4 font-semibold">We do not:</p>
                            <ul className="list-disc pl-5 space-y-1 mt-2">
                                <li>Store financial data on cloud servers</li>
                                <li>Share financial data</li>
                                <li>Sell financial data</li>
                                <li>Use financial data for advertising</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-game-text mb-4">5. Data Security</h2>
                            <p>We implement:</p>
                            <ul className="list-disc pl-5 mt-2">
                                <li>Local encrypted storage (if enabled)</li>
                                <li>No external data transmission (except optional AI usage)</li>
                                <li>No analytics tracking</li>
                                <li>No third-party ad networks</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-game-text mb-4">6. Data Sharing</h2>
                            <p>We do not share your personal or financial information with advertisers, third-party marketers, or external analytics services.</p>
                            <p className="mt-2">The App contains no advertisements.</p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-game-text mb-4">7. Children’s Privacy</h2>
                            <p>The App is not intended for children under 13 years of age. We do not knowingly collect personal information from children.</p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-game-text mb-4">8. User Control</h2>
                            <p>Users can:</p>
                            <ul className="list-disc pl-5 mt-2">
                                <li>Delete accounts</li>
                                <li>Delete transactions</li>
                                <li>Disable SMS scanning</li>
                                <li>Revoke Gmail access</li>
                                <li>Disable AI features</li>
                                <li>Uninstall the app to remove all data</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-xl font-bold text-game-text mb-4">9. Changes to This Policy</h2>
                            <p>We may update this Privacy Policy from time to time. Changes will be reflected with an updated “Last Updated” date.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-game-text mb-4">10. Contact Information</h2>
                            <p>If you have any questions about this Privacy Policy, you may contact:</p>
                            <p className="mt-2"><strong>Email:</strong> support@soloknight.in</p>
                        </section>
                    </div>
                </motion.div>
            </div>
        </MainLayout>
    );
};
