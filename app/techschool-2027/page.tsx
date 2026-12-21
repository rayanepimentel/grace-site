'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FaArrowRight, FaBullseye, FaCalendarAlt, FaChalkboardTeacher, FaCode, FaLightbulb, FaLaptopCode, FaUsers,
} from 'react-icons/fa';
import type { IconType } from 'react-icons';
import { publicAsset } from '../../utils/publicAsset';
// fontes usadas - Montserrat e Science Gothic


const highlights: { icon: IconType; title: string; description: string }[] = [
  {
    icon: FaUsers,
    title: 'Para meninas de 8 a 18 anos',
    description: 'Uma experiência de aprendizado colaborativo, com equipes organizadas por faixa etária.',
  },
  {
    icon: FaLaptopCode,
    title: 'Sem experiência prévia',
    description: 'As atividades começam do início. Curiosidade e vontade de aprender são o que importa.',
  },
  {
    icon: FaBullseye,
    title: 'Participação gratuita',
    description: 'A escola é gratuita para as alunas e realizada com o apoio de pessoas voluntárias e parceiras.',
  },
];

const program = [
  {
    icon: FaLightbulb,
    title: 'Investigar desafios',
    description: 'As equipes observam problemas da comunidade e escolhem um tema que gostariam de transformar.',
  },
  {
    icon: FaUsers,
    title: 'Desenhar uma solução',
    description: 'Com design thinking, as alunas pesquisam, compartilham ideias e planejam uma solução útil.',
  },
  {
    icon: FaCode,
    title: 'Criar com tecnologia',
    description: 'As participantes aprendem conceitos de desenvolvimento e constroem um aplicativo em equipe.',
  },
  {
    icon: FaChalkboardTeacher,
    title: 'Apresentar o projeto',
    description: 'Cada equipe prepara um plano de negócios e um pitch para contar sua ideia ao mundo.',
  },
];

const faqs = [
  {
    question: 'A TechSchool é gratuita?',
    answer:
      'Sim. A participação das alunas é gratuita. A iniciativa acontece com o apoio de pessoas voluntárias e instituições parceiras.',
  },
  {
    question: 'Quem pode participar?',
    answer:
      'A TechSchool é voltada para meninas de 8 a 18 anos. As informações sobre critérios e etapas de seleção são divulgadas a cada edição.',
  },
  {
    question: 'Preciso saber programar?',
    answer:
      'Não. Não é necessário ter conhecimentos prévios. A escola apresenta os conteúdos necessários ao longo das atividades.',
  },
  {
    question: 'O que as participantes aprendem?',
    answer:
      'As equipes trabalham com identificação de problemas, design thinking, desenvolvimento de aplicativos, empreendedorismo e apresentação de projetos.',
  },
  {
    question: 'Quando abrem as inscrições para 2027?',
    answer:
      'As inscrições irão até dia 10/01, demais datas e orientações da edição de 2027 serão divulgadas nos canais oficiais do GRACE. Acompanhe as redes sociais para receber as novidades.',
  },
];

const photos = [1, 2, 3, 4, 5, 6];

export default function TechSchool2027Page() {
  return (
    <>
      <section className="overflow-hidden bg-[#0C221E] pt-32 pb-16 text-white">
        <div className="container mx-auto grid items-center gap-10 px-4 md:grid-cols-2 md:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#F098c1] font-scienceGothic">
              GRACE-ICMC-USP
            </p>
            <h1 className="mb-5 text-4xl font-bold leading-tight text-white md:text-6xl font-scienceGothic">
              TechSchool <span className="text-[#F098c1]">2027</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
              Uma escola de verão gratuita para meninas de 8 a 18 anos descobrirem a tecnologia criando soluções para
              desafios reais.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mx-auto w-full max-w-sm"
          >
            <div className="relative aspect-square overflow-hidden rounded-full bg-[#FFFFFF] shadow-2xl md:p-8">
              <Image
                src={publicAsset('/assets/img/techschool/logo.png')}
                alt="Logo da TechSchool"
                fill
                priority
                sizes="(max-width: 768px) 80vw, 360px"
                className="object-contain"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#F098c1] py-7 text-[#0A0A0A]">
        <div className="container mx-auto flex flex-col items-center justify-between gap-5 px-4 text-center md:flex-row md:text-left">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#0C221E] font-scienceGothic">
              Uma experiência para criar e aprender
            </p>
            <h2 className="mt-1 text-xl font-bold md:text-2xl font-scienceGothic">
              Tecnologia, criatividade e trabalho em equipe
            </h2>
          </div>
          <Link
            href="#programa"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#0C221E] px-6 py-3 font-semibold text-white transition hover:bg-[#0A0A0A] font-scienceGothic"
          >
            Conheça o programa <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="section bg-white font-montserrat">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mx-auto max-w-4xl text-center"
          >
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-[#0C221E] font-scienceGothic">Sobre a iniciativa</p>
            <h2 className="mb-5 text-3xl font-bold text-gray-900 md:text-4xl font-scienceGothic">
              Meninas criando tecnologia para mudar o mundo
            </h2>
            <p className="text-lg leading-relaxed text-gray-700">
              A TechSchool é uma escola de verão organizada pelo GRACE, projeto de extensão do ICMC-USP. Inspirada
              pela Technovation Girls, convida meninas a identificar desafios de suas comunidades e desenvolver
              aplicativos que proponham soluções. Durante a jornada, elas aprendem, colaboram e compartilham suas
              ideias com confiança.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {highlights.map(({ icon: Icon, title, description }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center"
              >
                <Icon className="mx-auto mb-4 text-4xl text-[#F098c1]" aria-hidden="true" />
                <h3 className="mb-2 text-xl font-bold text-gray-900 font-scienceGothic">{title}</h3>
                <p className="text-gray-600">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="programa" className="section bg-gray-50 font-montserrat">
        <div className="container mx-auto px-4">
          <div className="section-title">
            <h2 className="font-scienceGothic">A JORNADA</h2>
            <p className="font-scienceGothic">Da ideia ao projeto</p>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
            {program.map(({ icon: Icon, title, description }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="flex gap-5 rounded-2xl border border-[#F098c1]/50 bg-white p-6 shadow-sm"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0C221E] text-xl text-[#F098c1]">
                  <Icon aria-hidden="true" />
                </span>
                <div>
                  <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-[#0C221E] font-scienceGothic">
                    Etapa {index + 1}
                  </p>
                  <h3 className="mb-2 text-xl font-bold text-gray-900 font-scienceGothic">{title}</h3>
                  <p className="leading-relaxed text-gray-600">{description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>



      <section id="patrocinio" className="section bg-white font-montserrat">
        <div className="container mx-auto px-4">
          <div className="section-title">
            <h2 className="font-scienceGothic">Hall da fama</h2>
            <p className="font-scienceGothic">Quem apoia nosso projeto</p>
            <div className="mx-auto grid grid-cols-1 md:grid-cols-2 max-w-5xl gap-6 mt-8">
                        <motion.div
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.1 }}
                          viewport={{ once: true }}
                          className="bg-[#FFFFFF] rounded-2xl shadow-lg p-8 border border-[#F098c1]/50 transition-all text-center group"
                        >
                          <div className="flex justify-center mb-4">
                            <Image
                              src={publicAsset('/assets/parcerias/nic-br.webp')}
                              alt="Logo Meninas Digitais"
                              width={120}
                              height={120}
                              className="object-contain rounded-full"
                            />
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#0C221E] transition-colors font-scienceGothic">
                            <a href="https://nic.br/" target="_blank" rel="noopener noreferrer">
                              Nic.br
                            </a>
                          </h3>
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.1 }}
                          viewport={{ once: true }}
                          className="bg-[#FFFFFF] rounded-2xl shadow-lg p-8 border border-[#F098c1]/50 p-8 transition-all text-center group"
                        >
                          <div className="flex justify-center mb-4">
                            <Image
                              src={publicAsset('/assets/parcerias/logicalis.webp')}
                              alt="Logo Meninas Digitais"
                              width={120}
                              height={120}
                              className="object-contain rounded-full"
                            />
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#0C221E] transition-colors font-scienceGothic">
                            <a href="https://www.la.logicalis.com/pt-br" target="_blank" rel="noopener noreferrer">
                              Logicalis
                            </a>
                          </h3>
                        </motion.div>

                      </div>
          </div>
          </div>


      </section>

      <section className="section bg-gray-50 font-montserrat">
        <div className="container mx-auto px-4">
          <div className="section-title">
            <h2 className="font-scienceGothic">QUEM JÁ PARTICIPOU</h2>
            <p className="font-scienceGothic">Aprendizados que ficam</p>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-[#0C221E] p-7"
            >
              <p className="text-lg leading-relaxed text-white">
                “Participar desse projeto foi algo que me marcou muito, principalmente pelos ensinamentos e pelo
                estímulo ao trabalho em equipe entre as garotas.”
              </p>
              <footer className="mt-5 font-semibold text-[#F098c1]">Gabriela Locateli · Ex-aluna</footer>
            </motion.blockquote>
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-[#0C221E] p-7"
            >
              <p className="text-lg leading-relaxed text-white">
                “Tenho certeza de que a participação na escola de verão vai mudar a vida de muitas meninas,
                especialmente a minha.”
              </p>
              <footer className="mt-5 font-semibold text-[#F098c1]">Adrielly Inocêncio · Ex-aluna</footer>
            </motion.blockquote>
          </div>
        </div>
      </section>

      <section id="faq" className="section bg-white font-montserrat">
        <div className="container mx-auto px-4">
          <div className="section-title">
            <h2 className="font-scienceGothic">DÚVIDAS FREQUENTES</h2>
            <p className="font-scienceGothic">Ficou com alguma pergunta?</p>
          </div>
          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map(({ question, answer }) => (
              <details key={question} className="group rounded-xl bg-white p-5 shadow-sm">
                <summary className="cursor-pointer list-none pr-8 font-semibold text-gray-900 marker:hidden font-scienceGothic">
                  <span className="flex items-center justify-between gap-4">
                    {question}
                    <span className="text-xl text-[#0C221E] transition group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-4 leading-relaxed text-gray-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-gray-50 font-montserrat">
        <div className="container mx-auto px-4">
          <div className="section-title">
            <h2 className="font-scienceGothic">EDIÇÕES ANTERIORES</h2>
            <p className="font-scienceGothic">Um pouco da nossa história</p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo, index) => (
              <motion.div
                key={photo}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
                viewport={{ once: true }}
                className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md"
              >
                <Image
                  src={publicAsset(`/assets/img/midia/img${photo}.png`)}
                  alt={`Registro de uma edição anterior da TechSchool ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0C221E] py-16 text-center text-white font-montserrat">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl"
          >
            <FaCalendarAlt className="mx-auto mb-4 text-4xl text-[#F098c1]" aria-hidden="true" />
            <h2 className="mb-4 text-3xl font-bold md:text-4xl font-scienceGothic">Quer acompanhar a edição 2027?</h2>
            <p className="mb-8 text-lg text-white/85">
              Acompanhe os canais oficiais do GRACE para saber quando serão divulgadas as inscrições e novidades da
              próxima TechSchool.
            </p>
            <Link
              href="https://www.instagram.com/grace.icmc.usp/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F098c1] px-7 py-3 font-semibold text-[#0A0A0A] transition hover:bg-white font-scienceGothic"
            >
              Siga o GRACE <FaArrowRight aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
