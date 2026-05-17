import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Briefcase, Calendar } from "lucide-react";

export function ExperienceSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="experience" className="relative py-32 bg-black overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0">
                <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
            </div>

            <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        Experience
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto" />
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    <motion.div
                        className="group relative p-8 bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden transition-all duration-500"
                        initial={{ opacity: 0, x: -30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        whileHover={{ y: -5, boxShadow: "0 20px 60px rgba(96, 165, 250, 0.2)" }}
                    >
                        <div className="absolute top-6 right-6 flex items-center gap-2 px-3 py-1.5 bg-blue-500/20 border border-blue-500/30 rounded-full backdrop-blur-sm">
                            <Calendar size={14} className="text-blue-400" />
                            <span className="text-blue-400 text-sm font-medium">Dec 2024 - April 2025</span>
                        </div>

                        <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                                    <Briefcase className="text-white" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-2xl group-hover:text-blue-300 transition-colors">
                                        Research Intern
                                    </h3>
                                    <div className="text-blue-400 text-lg">National Health Research Institute, Taiwan</div>
                                </div>
                            </div>

                            <ul className="space-y-3 text-gray-400 leading-relaxed mt-6">
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2 mt-1">•</span>
                                    <span>Trained and implemented a deep learning Model for wound detection and classification (Acute, Chronic, Necrotic) using YoloV8.</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2 mt-1">•</span>
                                    <span>Trained custom YoloV8 models with multiple configurations to enhance detection accuracy and optimize performance.</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2 mt-1">•</span>
                                    <span>Preprocessed and structured large-scale wound datasets, handling image sorting, format conversion, and annotation for training.</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2 mt-1">•</span>
                                    <span>Developed classification models (EfficientNetB0, DenseNet121, InceptionV3, VGG16, ResNet) for wound Classification.</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2 mt-1">•</span>
                                    <span>Utilized PyTorch, TensorFlow, and Python to develop, optimize, and evaluate deep learning models.</span>
                                </li>
                            </ul>
                        </div>

                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-all duration-500 rounded-3xl -z-10" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
