import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocation } from "wouter";
import { ChevronLeft } from "lucide-react";

export default function GerundInfinitives() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-8">
        <div className="max-w-6xl mx-auto px-4">
          <Button
            variant="ghost"
            className="text-white hover:bg-white/20 mb-4"
            onClick={() => setLocation("/")}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          <h1 className="text-4xl font-bold mb-2">Gerunds & Infinitives</h1>
          <p className="text-orange-100">Master the rules and understand the WHY behind each usage</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <Tabs defaultValue="rules" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="rules">Rules</TabsTrigger>
            <TabsTrigger value="exercise4a">Exercise 4a</TabsTrigger>
            <TabsTrigger value="exercise4c">Exercise 4c</TabsTrigger>
            <TabsTrigger value="meanings">Meaning Changes</TabsTrigger>
          </TabsList>

          {/* Rules Tab */}
          <TabsContent value="rules" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">What are Gerunds and Infinitives?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500">
                    <h3 className="text-xl font-bold text-orange-900 mb-3">Gerunds (Verb + ing)</h3>
                    <p className="text-gray-700 mb-4">
                      Gerunds are verb forms ending in <span className="font-mono bg-white px-2 py-1">-ing</span> that function as nouns.
                    </p>
                    <div className="bg-white p-4 rounded mb-3">
                      <p className="font-semibold text-gray-900 mb-2">Examples:</p>
                      <ul className="space-y-2 text-gray-700">
                        <li>• <span className="font-mono">Swimming</span> is good exercise</li>
                        <li>• I enjoy <span className="font-mono">reading</span> books</li>
                        <li>• <span className="font-mono">Learning</span> English takes time</li>
                      </ul>
                    </div>
                    <p className="text-sm text-gray-600">
                      <strong>Portuguese:</strong> Um gerúndio é uma forma verbal que termina em <span className="font-mono">-ing</span> e funciona como um substantivo.
                    </p>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
                    <h3 className="text-xl font-bold text-blue-900 mb-3">Infinitives (To + Verb)</h3>
                    <p className="text-gray-700 mb-4">
                      Infinitives are the base form of a verb, usually preceded by <span className="font-mono bg-white px-2 py-1">to</span>.
                    </p>
                    <div className="bg-white p-4 rounded mb-3">
                      <p className="font-semibold text-gray-900 mb-2">Examples:</p>
                      <ul className="space-y-2 text-gray-700">
                        <li>• I want <span className="font-mono">to swim</span></li>
                        <li>• It's easy <span className="font-mono">to learn</span></li>
                        <li>• She decided <span className="font-mono">to travel</span></li>
                      </ul>
                    </div>
                    <p className="text-sm text-gray-600">
                      <strong>Portuguese:</strong> Um infinitivo é a forma base de um verbo, geralmente precedida por <span className="font-mono">to</span>.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">When to Use Gerunds</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-4 rounded-lg border border-orange-200">
                    <h4 className="font-bold text-gray-900 mb-2">1. As the subject of a sentence</h4>
                    <p className="text-gray-700 mb-2"><span className="font-mono bg-white px-2 py-1">Reading</span> helps improve vocabulary.</p>
                    <p className="text-sm text-gray-600"><strong>PT:</strong> A leitura ajuda a melhorar o vocabulário.</p>
                  </div>

                  <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-4 rounded-lg border border-orange-200">
                    <h4 className="font-bold text-gray-900 mb-2">2. After prepositions</h4>
                    <p className="text-gray-700 mb-2">I'm interested <span className="font-mono bg-white px-2 py-1">in learning</span> English.</p>
                    <p className="text-sm text-gray-600"><strong>PT:</strong> Estou interessado em aprender inglês.</p>
                  </div>

                  <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-4 rounded-lg border border-orange-200">
                    <h4 className="font-bold text-gray-900 mb-2">3. After specific verbs</h4>
                    <p className="text-gray-700 mb-2">She <span className="font-mono bg-white px-2 py-1">enjoys reading</span> novels.</p>
                    <p className="text-sm text-gray-600 mb-2"><strong>Common verbs:</strong> enjoy, finish, mind, avoid, suggest, consider, deny, risk, imagine, practice, involve, can't stand, can't help, look forward to, be worth</p>
                    <p className="text-sm text-gray-600"><strong>PT:</strong> Ela gosta de ler romances.</p>
                  </div>

                  <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-4 rounded-lg border border-orange-200">
                    <h4 className="font-bold text-gray-900 mb-2">4. In certain expressions</h4>
                    <p className="text-gray-700 mb-2"><span className="font-mono bg-white px-2 py-1">It's no use crying</span> over spilled milk.</p>
                    <p className="text-sm text-gray-600"><strong>Expressions:</strong> it's no use, there's no point in, it's worth</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">When to Use Infinitives</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-bold text-gray-900 mb-2">1. To express purpose</h4>
                    <p className="text-gray-700 mb-2">I study hard <span className="font-mono bg-white px-2 py-1">to pass</span> the exam.</p>
                    <p className="text-sm text-gray-600"><strong>PT:</strong> Eu estudo muito para passar no exame.</p>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-bold text-gray-900 mb-2">2. After specific verbs</h4>
                    <p className="text-gray-700 mb-2">They <span className="font-mono bg-white px-2 py-1">decided to leave</span> early.</p>
                    <p className="text-sm text-gray-600 mb-2"><strong>Common verbs:</strong> agree, decide, expect, hope, plan, promise, refuse, want, would like, afford, manage, pretend, tend, threaten</p>
                    <p className="text-sm text-gray-600"><strong>PT:</strong> Eles decidiram sair cedo.</p>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-bold text-gray-900 mb-2">3. After adjectives</h4>
                    <p className="text-gray-700 mb-2">It's <span className="font-mono bg-white px-2 py-1">easy to learn</span> English.</p>
                    <p className="text-sm text-gray-600"><strong>PT:</strong> É fácil aprender inglês.</p>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-bold text-gray-900 mb-2">4. After 'too' and 'enough'</h4>
                    <p className="text-gray-700 mb-2">It's <span className="font-mono bg-white px-2 py-1">too cold to go</span> outside.</p>
                    <p className="text-sm text-gray-600"><strong>PT:</strong> Está muito frio para sair.</p>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-bold text-gray-900 mb-2">5. After ordinal numbers and superlatives</h4>
                    <p className="text-gray-700 mb-2">He was the <span className="font-mono bg-white px-2 py-1">first to arrive</span>.</p>
                    <p className="text-sm text-gray-600"><strong>PT:</strong> Ele foi o primeiro a chegar.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Exercise 4a Tab */}
          <TabsContent value="exercise4a" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Exercise 4a: Categorizing Verbs</CardTitle>
                <CardDescription>
                  Write the verbs or phrases in the correct column
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gradient-to-r from-orange-200 to-red-200">
                        <th className="border border-orange-400 p-4 text-left font-bold text-gray-900">+ Infinitive</th>
                        <th className="border border-orange-400 p-4 text-left font-bold text-gray-900">+ Gerund</th>
                        <th className="border border-orange-400 p-4 text-left font-bold text-gray-900">+ Base Form</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="hover:bg-orange-50">
                        <td className="border border-orange-200 p-4">
                          <ul className="space-y-2 text-gray-700">
                            <li>• afford</li>
                            <li>• agree</li>
                            <li>• happen</li>
                            <li>• manage</li>
                            <li>• pretend</li>
                            <li>• refuse</li>
                            <li>• tend</li>
                            <li>• threaten</li>
                          </ul>
                        </td>
                        <td className="border border-orange-200 p-4">
                          <ul className="space-y-2 text-gray-700">
                            <li>• avoid</li>
                            <li>• can't help</li>
                            <li>• can't stand</li>
                            <li>• deny</li>
                            <li>• imagine</li>
                            <li>• involve</li>
                            <li>• be worth</li>
                            <li>• look forward to</li>
                            <li>• miss</li>
                            <li>• practice</li>
                            <li>• regret</li>
                            <li>• risk</li>
                            <li>• suggest</li>
                          </ul>
                        </td>
                        <td className="border border-orange-200 p-4">
                          <ul className="space-y-2 text-gray-700">
                            <li>• had better</li>
                            <li>• would rather</li>
                          </ul>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
                  <h4 className="font-bold text-gray-900 mb-3">Key Insight</h4>
                  <p className="text-gray-700 mb-3">
                    While there are patterns, the choice between gerund and infinitive is largely a matter of <strong>convention and common usage</strong> in English. These patterns have developed over centuries of language use, and there isn't always a logical "rule" that explains why a particular verb takes a gerund or infinitive.
                  </p>
                  <p className="text-gray-700" style={{color: '#eff6ff'}}>
                    <strong>Portuguese equivalent:</strong> Embora existam padrões, a escolha entre gerúndio e infinitivo é em grande parte uma questão de convenção e uso comum em inglês. Esses padrões se desenvolveram ao longo de séculos de uso da língua.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Exercise 4c Tab */}
          <TabsContent value="exercise4c" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Exercise 4c: Detailed Analysis</CardTitle>
                <CardDescription>
                  Cross out the wrong form. Check if both are possible.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-6">
                  {[
                    {
                      num: 1,
                      sentence: "I regret not going / not having gone to the doctor earlier.",
                      correct: "Both are possible",
                      explanation: "The verb 'regret' can be followed by a gerund to express sorrow about a past action. The perfect gerund 'having gone' emphasizes the completion of the action in the past.",
                      portuguese: ""
                    },
                    {
                      num: 2,
                      sentence: "I hate telling / being told that I've gained weight.",
                      correct: "Being told",
                      explanation: "'Telling' (active voice) and 'being told' (passive voice) are both correct after 'hate.' The choice depends on whether the subject is performing the action or receiving it.\n\n*** Telling could also work, but not in this case because of context.",
                      portuguese: ""
                    },
                    {
                      num: 3,
                      sentence: "I'd like to have stopped / to stop smoking sooner, but at least I've finally done it.",
                      correct: "to have stopped",
                      explanation: "'Would like' is followed by an infinitive. The perfect infinitive 'to have stopped' expresses a wish or regret about a past action that did not happen or was not completed sooner.",
                      portuguese: ""
                    },
                    {
                      num: 4,
                      sentence: "I was unwise not to take / not to have taken all the antibiotics.",
                      correct: "Both are possible",
                      explanation: "After adjectives like 'unwise,' we use the infinitive. Both the simple infinitive 'to take' and the perfect infinitive 'to have taken' are possible, with the perfect infinitive emphasizing the past nature of the action.",
                      portuguese: ""
                    },
                    {
                      num: 5,
                      sentence: "Is it easier to park / park at the hospital now?",
                      correct: "to park",
                      explanation: "The structure 'It is + adjective + infinitive' is used to express opinions or make general statements. Therefore, 'to park' is the correct form. (It's hard to say, it's nice to meet you)",
                      portuguese: ""
                    },
                    {
                      num: 6,
                      sentence: "I exercise enough to stay / for staying in reasonably good shape.",
                      correct: "to stay",
                      explanation: "To express purpose, English uses the infinitive. We rarely use 'for + ing' for personal purpose.",
                      portuguese: ""
                    },
                    {
                      num: 7,
                      sentence: "It's no use worrying / to worry about being out of shape if you don't change your diet.",
                      correct: "worrying",
                      explanation: "The expression \"It's no use\" is always followed by a gerund to express that an action is pointless or futile. AKA Pure memorization.",
                      portuguese: ""
                    },
                    {
                      num: 8,
                      sentence: "She was the first woman to become / becoming a professor of cardiac surgery.",
                      correct: "to become",
                      explanation: "After ordinal numbers (first, second, etc.) followed by a noun, we typically use the infinitive to describe the purpose or result.",
                      portuguese: ""
                    }
                  ].map((item) => (
                    <div key={item.num} className="bg-white p-6 rounded-lg border-l-4 border-orange-500 hover:shadow-md transition-shadow">
                      <div className="mb-3">
                        <p className="font-semibold text-gray-900 mb-2">
                          <span className="bg-orange-100 text-orange-900 px-3 py-1 rounded-full font-bold">{item.num}</span>
                        </p>
                        <p className="text-lg text-gray-800 italic mb-3">{item.sentence}</p>
                        <p className="inline-block bg-green-100 text-green-900 px-3 py-1 rounded font-semibold mb-4">
                          ✓ Correct: {item.correct}
                        </p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded mb-3">
                        <p className="text-gray-700 mb-2"><strong>Explanation:</strong> {item.explanation}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Meaning Changes Tab */}
          <TabsContent value="meanings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Verbs with Different Meanings</CardTitle>
                <CardDescription>
                  These verbs change meaning depending on whether they're followed by a gerund or infinitive
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-6">
                  {[
                    {
                      verb: "Stop",
                      gerund: {
                        meaning: "To cease an activity",
                        portuguese: "Parar de fazer algo",
                        example: "He stopped smoking years ago.",
                        examplePT: "Ele parou de fumar anos atrás."
                      },
                      infinitive: {
                        meaning: "To pause in order to do something else",
                        portuguese: "Parar para fazer algo",
                        example: "He stopped to smoke.",
                        examplePT: "Ele parou para fumar."
                      }
                    },
                    {
                      verb: "Remember",
                      gerund: {
                        meaning: "To recall a past event",
                        portuguese: "Lembrar-se de algo que já aconteceu",
                        example: "I remember meeting him before.",
                        examplePT: "Eu me lembro de tê-lo conhecido antes."
                      },
                      infinitive: {
                        meaning: "To remember to do something (a duty)",
                        portuguese: "Lembrar-se de fazer algo que precisa ser feito",
                        example: "Remember to lock the door.",
                        examplePT: "Lembre-se de trancar a porta."
                      }
                    },
                    {
                      verb: "Forget",
                      gerund: {
                        meaning: "To not recall a past event",
                        portuguese: "Esquecer-se de algo que já aconteceu",
                        example: "I'll never forget visiting Paris.",
                        examplePT: "Nunca esquecerei de ter visitado Paris."
                      },
                      infinitive: {
                        meaning: "To not remember to do something",
                        portuguese: "Esquecer-se de fazer algo que precisa ser feito",
                        example: "I forgot to buy milk.",
                        examplePT: "Esqueci de comprar leite."
                      }
                    },
                    {
                      verb: "Regret",
                      gerund: {
                        meaning: "To feel sorry about something you did",
                        portuguese: "Arrepender-se de algo que fez",
                        example: "I regret telling her the secret.",
                        examplePT: "Arrependo-me de ter contado o segredo a ela."
                      },
                      infinitive: {
                        meaning: "To be sorry to have to tell someone something",
                        portuguese: "Lamentar ter que informar algo a alguém",
                        example: "We regret to inform you that your application was unsuccessful.",
                        examplePT: "Lamentamos informar que sua inscrição não foi bem-sucedida."
                      }
                    },
                    {
                      verb: "Try",
                      gerund: {
                        meaning: "To experiment with something as a method",
                        portuguese: "Experimentar algo como método para resolver um problema",
                        example: "If you can't open the jar, try twisting it harder.",
                        examplePT: "Se você não conseguir abrir o pote, tente girá-lo com mais força."
                      },
                      infinitive: {
                        meaning: "To make an effort to do something difficult",
                        portuguese: "Fazer um esforço para fazer algo difícil",
                        example: "I tried to lift the heavy box.",
                        examplePT: "Eu tentei levantar a caixa pesada."
                      }
                    }
                  ].map((item) => (
                    <div key={item.verb} className="bg-white rounded-lg border-2 border-orange-200 overflow-hidden">
                      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4">
                        <h3 className="text-2xl font-bold">{item.verb}</h3>
                      </div>
                      <div className="grid md:grid-cols-2 gap-0">
                        <div className="p-6 border-r border-orange-200">
                          <h4 className="text-lg font-bold text-orange-700 mb-2">+ Gerund</h4>
                          <p className="text-gray-700 mb-2"><strong>{item.gerund.meaning}</strong></p>
                          <p className="text-sm text-gray-600 mb-3">PT: {item.gerund.portuguese}</p>
                          <div className="bg-orange-50 p-3 rounded">
                            <p className="text-gray-800 italic mb-1">{item.gerund.example}</p>
                            <p className="text-sm text-gray-600">{item.gerund.examplePT}</p>
                          </div>
                        </div>
                        <div className="p-6">
                          <h4 className="text-lg font-bold text-blue-700 mb-2">+ Infinitive</h4>
                          <p className="text-gray-700 mb-2"><strong>{item.infinitive.meaning}</strong></p>
                          <p className="text-sm text-gray-600 mb-3">PT: {item.infinitive.portuguese}</p>
                          <div className="bg-blue-50 p-3 rounded">
                            <p className="text-gray-800 italic mb-1">{item.infinitive.example}</p>
                            <p className="text-sm text-gray-600">{item.infinitive.examplePT}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="mb-2">
            English Grammar for Brazilian Students
          </p>
          <p className="text-sm text-gray-500">
            Master Gerunds, Infinitives, and Indefinite Pronouns
          </p>
        </div>
      </footer>
    </div>
  );
}
