import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocation } from "wouter";
import { ChevronLeft } from "lucide-react";

export default function IndefinitePronounsPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-8">
        <div className="max-w-6xl mx-auto px-4">
          <Button
            variant="ghost"
            className="text-white hover:bg-white/20 mb-4"
            onClick={() => setLocation("/")}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          <h1 className="text-4xl font-bold mb-2">Indefinite Pronouns</h1>
          <p className="text-green-100">Learn to use someone, anybody, nothing, everywhere, and more</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="people">People</TabsTrigger>
            <TabsTrigger value="things">Things</TabsTrigger>
            <TabsTrigger value="places">Places</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">What are Indefinite Pronouns?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-gray-700 text-lg">
                  Indefinite pronouns are words that refer to people, things, or places in a general or non-specific way. They allow us to talk about unspecified individuals or objects without naming them directly.
                </p>
                <p className="text-gray-700">
                  <strong>Portuguese:</strong> Pronomes indefinidos são palavras que se referem a pessoas, coisas ou lugares de forma geral ou não-específica. Eles nos permitem falar sobre indivíduos ou objetos não especificados sem nomeá-los diretamente.
                </p>

                <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
                  <h3 className="font-bold text-gray-900 mb-3">Three Main Categories</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-white p-4 rounded">
                      <p className="font-bold text-orange-700 mb-2">👥 People</p>
                      <p className="text-sm text-gray-700">someone, anybody, nobody, everyone</p>
                    </div>
                    <div className="bg-white p-4 rounded">
                      <p className="font-bold text-blue-700 mb-2">📦 Things</p>
                      <p className="text-sm text-gray-700">something, anything, nothing, everything</p>
                    </div>
                    <div className="bg-white p-4 rounded">
                      <p className="font-bold text-green-700 mb-2">📍 Places</p>
                      <p className="text-sm text-gray-700">somewhere, anywhere, nowhere, everywhere</p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                  <h3 className="font-bold text-gray-900 mb-3">Key Grammar Rules</h3>
                  <div className="space-y-3">
                    <div className="flex gap-3">
                      <span className="text-2xl">1️⃣</span>
                      <div>
                        <p className="font-semibold text-gray-900">Singular Verbs</p>
                        <p className="text-gray-700">Indefinite pronouns ending in <span className="font-mono bg-white px-2 py-1">-one</span>, <span className="font-mono bg-white px-2 py-1">-body</span>, and <span className="font-mono bg-white px-2 py-1">-thing</span> are always <strong>singular</strong> and take a singular verb.</p>
                        <p className="text-sm text-gray-600 mt-1">Example: <span className="italic">Everyone is here</span> (not "are")</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-2xl">2️⃣</span>
                      <div>
                        <p className="font-semibold text-gray-900">Question vs. Negative Context</p>
                        <p className="text-gray-700">Use <span className="font-mono bg-white px-2 py-1">-body/-one/-thing</span> forms in questions and positive statements. Use <span className="font-mono bg-white px-2 py-1">no-</span> forms or <span className="font-mono bg-white px-2 py-1">-body/-one/-thing</span> in negative sentences.</p>
                        <p className="text-sm text-gray-600 mt-1">Example: <span className="italic">Nobody came</span> (not "Nobody didn't come")</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* People Tab */}
          <TabsContent value="people" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Indefinite Pronouns for People</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gradient-to-r from-orange-200 to-yellow-200">
                        <th className="border border-orange-400 p-4 text-left font-bold text-gray-900">Pronoun</th>
                        <th className="border border-orange-400 p-4 text-left font-bold text-gray-900">Meaning (English)</th>
                        <th className="border border-orange-400 p-4 text-left font-bold text-gray-900">Meaning (Portuguese)</th>
                        <th className="border border-orange-400 p-4 text-left font-bold text-gray-900">Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="hover:bg-orange-50">
                        <td className="border border-orange-200 p-4 font-mono font-bold">someone</td>
                        <td className="border border-orange-200 p-4">an unspecified person</td>
                        <td className="border border-orange-200 p-4">alguém</td>
                        <td className="border border-orange-200 p-4">Someone called you.</td>
                      </tr>
                      <tr className="hover:bg-orange-50">
                        <td className="border border-orange-200 p-4 font-mono font-bold">somebody</td>
                        <td className="border border-orange-200 p-4">an unspecified person (informal)</td>
                        <td className="border border-orange-200 p-4">alguém (informal)</td>
                        <td className="border border-orange-200 p-4">Somebody left their bag here.</td>
                      </tr>
                      <tr className="hover:bg-orange-50">
                        <td className="border border-orange-200 p-4 font-mono font-bold">anyone</td>
                        <td className="border border-orange-200 p-4">any person (used in questions and negatives)</td>
                        <td className="border border-orange-200 p-4">qualquer pessoa, ninguém</td>
                        <td className="border border-orange-200 p-4">Does anyone know the answer?</td>
                      </tr>
                      <tr className="hover:bg-orange-50">
                        <td className="border border-orange-200 p-4 font-mono font-bold">anybody</td>
                        <td className="border border-orange-200 p-4">any person (informal)</td>
                        <td className="border border-orange-200 p-4">qualquer pessoa, ninguém (informal)</td>
                        <td className="border border-orange-200 p-4">Anybody can do it.</td>
                      </tr>
                      <tr className="hover:bg-orange-50">
                        <td className="border border-orange-200 p-4 font-mono font-bold">no one</td>
                        <td className="border border-orange-200 p-4">not a single person</td>
                        <td className="border border-orange-200 p-4">ninguém</td>
                        <td className="border border-orange-200 p-4">No one answered the phone.</td>
                      </tr>
                      <tr className="hover:bg-orange-50">
                        <td className="border border-orange-200 p-4 font-mono font-bold">nobody</td>
                        <td className="border border-orange-200 p-4">not a single person (informal)</td>
                        <td className="border border-orange-200 p-4">ninguém (informal)</td>
                        <td className="border border-orange-200 p-4">Nobody was home.</td>
                      </tr>
                      <tr className="hover:bg-orange-50">
                        <td className="border border-orange-200 p-4 font-mono font-bold">everyone</td>
                        <td className="border border-orange-200 p-4">all people</td>
                        <td className="border border-orange-200 p-4">todos, todo mundo</td>
                        <td className="border border-orange-200 p-4">Everyone is invited.</td>
                      </tr>
                      <tr className="hover:bg-orange-50">
                        <td className="border border-orange-200 p-4 font-mono font-bold">everybody</td>
                        <td className="border border-orange-200 p-4">all people (informal)</td>
                        <td className="border border-orange-200 p-4">todos, todo mundo (informal)</td>
                        <td className="border border-orange-200 p-4">Everybody loves ice cream.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-500">
                  <h3 className="font-bold text-gray-900 mb-3">Key Points for Brazilian Students</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex gap-2">
                      <span>✓</span>
                      <span><span className="font-mono bg-white px-2 py-1">Someone</span> and <span className="font-mono bg-white px-2 py-1">anybody</span> are used in positive statements and questions.</span>
                    </li>
                    <li className="flex gap-2">
                      <span>✓</span>
                      <span><span className="font-mono bg-white px-2 py-1">No one</span> and <span className="font-mono bg-white px-2 py-1">nobody</span> are inherently negative, so avoid using another negative word like "don't" in the same clause.</span>
                    </li>
                    <li className="flex gap-2">
                      <span>✓</span>
                      <span><span className="font-mono bg-white px-2 py-1">Everyone</span> and <span className="font-mono bg-white px-2 py-1">everybody</span> are singular and take a singular verb: <span className="italic">Everyone is here</span> (not "are").</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Things Tab */}
          <TabsContent value="things" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Indefinite Pronouns for Things</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gradient-to-r from-blue-200 to-cyan-200">
                        <th className="border border-blue-400 p-4 text-left font-bold text-gray-900">Pronoun</th>
                        <th className="border border-blue-400 p-4 text-left font-bold text-gray-900">Meaning (English)</th>
                        <th className="border border-blue-400 p-4 text-left font-bold text-gray-900">Meaning (Portuguese)</th>
                        <th className="border border-blue-400 p-4 text-left font-bold text-gray-900">Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="hover:bg-blue-50">
                        <td className="border border-blue-200 p-4 font-mono font-bold">something</td>
                        <td className="border border-blue-200 p-4">an unspecified thing</td>
                        <td className="border border-blue-200 p-4">algo, alguma coisa</td>
                        <td className="border border-blue-200 p-4">I have something to tell you.</td>
                      </tr>
                      <tr className="hover:bg-blue-50">
                        <td className="border border-blue-200 p-4 font-mono font-bold">anything</td>
                        <td className="border border-blue-200 p-4">any thing (used in questions and negatives)</td>
                        <td className="border border-blue-200 p-4">qualquer coisa, nada</td>
                        <td className="border border-blue-200 p-4">Do you need anything?</td>
                      </tr>
                      <tr className="hover:bg-blue-50">
                        <td className="border border-blue-200 p-4 font-mono font-bold">nothing</td>
                        <td className="border border-blue-200 p-4">not a single thing</td>
                        <td className="border border-blue-200 p-4">nada</td>
                        <td className="border border-blue-200 p-4">There is nothing to do.</td>
                      </tr>
                      <tr className="hover:bg-blue-50">
                        <td className="border border-blue-200 p-4 font-mono font-bold">everything</td>
                        <td className="border border-blue-200 p-4">all things</td>
                        <td className="border border-blue-200 p-4">tudo</td>
                        <td className="border border-blue-200 p-4">Everything is ready.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="bg-cyan-50 p-6 rounded-lg border-l-4 border-cyan-500">
                  <h3 className="font-bold text-gray-900 mb-3">Usage Patterns</h3>
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded">
                      <p className="font-semibold text-gray-900 mb-2">Positive Statements</p>
                      <p className="text-gray-700 mb-2">Use <span className="font-mono bg-blue-50 px-2 py-1">something</span> or <span className="font-mono bg-blue-50 px-2 py-1">everything</span></p>
                      <p className="text-sm text-gray-600 italic">Example: I need something from the store.</p>
                    </div>
                    <div className="bg-white p-4 rounded">
                      <p className="font-semibold text-gray-900 mb-2">Questions</p>
                      <p className="text-gray-700 mb-2">Use <span className="font-mono bg-blue-50 px-2 py-1">anything</span></p>
                      <p className="text-sm text-gray-600 italic">Example: Do you want anything to drink?</p>
                    </div>
                    <div className="bg-white p-4 rounded">
                      <p className="font-semibold text-gray-900 mb-2">Negative Statements</p>
                      <p className="text-gray-700 mb-2">Use <span className="font-mono bg-blue-50 px-2 py-1">nothing</span> or <span className="font-mono bg-blue-50 px-2 py-1">anything</span></p>
                      <p className="text-sm text-gray-600 italic">Example: I don't have anything to say. / I have nothing to say.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-500">
                  <h3 className="font-bold text-gray-900 mb-3">Key Points for Brazilian Students</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex gap-2">
                      <span>✓</span>
                      <span>Similar to people pronouns, <span className="font-mono bg-white px-2 py-1">anything</span> is used in questions and negative sentences.</span>
                    </li>
                    <li className="flex gap-2">
                      <span>✓</span>
                      <span><span className="font-mono bg-white px-2 py-1">Nothing</span> is inherently negative, so avoid using another negative word in the same clause.</span>
                    </li>
                    <li className="flex gap-2">
                      <span>✓</span>
                      <span>All thing pronouns are singular and take a singular verb: <span className="italic">Nothing is wrong</span> (not "are").</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Places Tab */}
          <TabsContent value="places" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Indefinite Pronouns for Places</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gradient-to-r from-green-200 to-emerald-200">
                        <th className="border border-green-400 p-4 text-left font-bold text-gray-900">Pronoun</th>
                        <th className="border border-green-400 p-4 text-left font-bold text-gray-900">Meaning (English)</th>
                        <th className="border border-green-400 p-4 text-left font-bold text-gray-900">Meaning (Portuguese)</th>
                        <th className="border border-green-400 p-4 text-left font-bold text-gray-900">Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="hover:bg-green-50">
                        <td className="border border-green-200 p-4 font-mono font-bold">somewhere</td>
                        <td className="border border-green-200 p-4">an unspecified place</td>
                        <td className="border border-green-200 p-4">em algum lugar</td>
                        <td className="border border-green-200 p-4">Let's go somewhere nice.</td>
                      </tr>
                      <tr className="hover:bg-green-50">
                        <td className="border border-green-200 p-4 font-mono font-bold">anywhere</td>
                        <td className="border border-green-200 p-4">any place (used in questions and negatives)</td>
                        <td className="border border-green-200 p-4">em qualquer lugar, em nenhum lugar</td>
                        <td className="border border-green-200 p-4">Can we go anywhere?</td>
                      </tr>
                      <tr className="hover:bg-green-50">
                        <td className="border border-green-200 p-4 font-mono font-bold">nowhere</td>
                        <td className="border border-green-200 p-4">not a single place</td>
                        <td className="border border-green-200 p-4">em nenhum lugar</td>
                        <td className="border border-green-200 p-4">I have nowhere to go.</td>
                      </tr>
                      <tr className="hover:bg-green-50">
                        <td className="border border-green-200 p-4 font-mono font-bold">everywhere</td>
                        <td className="border border-green-200 p-4">all places</td>
                        <td className="border border-green-200 p-4">em todo lugar</td>
                        <td className="border border-green-200 p-4">I looked everywhere.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="bg-emerald-50 p-6 rounded-lg border-l-4 border-emerald-500">
                  <h3 className="font-bold text-gray-900 mb-3">Usage Patterns</h3>
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded">
                      <p className="font-semibold text-gray-900 mb-2">Positive Statements</p>
                      <p className="text-gray-700 mb-2">Use <span className="font-mono bg-green-50 px-2 py-1">somewhere</span> or <span className="font-mono bg-green-50 px-2 py-1">everywhere</span></p>
                      <p className="text-sm text-gray-600 italic">Example: I've been somewhere special.</p>
                    </div>
                    <div className="bg-white p-4 rounded">
                      <p className="font-semibold text-gray-900 mb-2">Questions</p>
                      <p className="text-gray-700 mb-2">Use <span className="font-mono bg-green-50 px-2 py-1">anywhere</span></p>
                      <p className="text-sm text-gray-600 italic">Example: Have you been anywhere interesting?</p>
                    </div>
                    <div className="bg-white p-4 rounded">
                      <p className="font-semibold text-gray-900 mb-2">Negative Statements</p>
                      <p className="text-gray-700 mb-2">Use <span className="font-mono bg-green-50 px-2 py-1">nowhere</span> or <span className="font-mono bg-green-50 px-2 py-1">anywhere</span></p>
                      <p className="text-sm text-gray-600 italic">Example: I don't want to go anywhere. / I have nowhere to go.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-500">
                  <h3 className="font-bold text-gray-900 mb-3">Key Points for Brazilian Students</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex gap-2">
                      <span>✓</span>
                      <span><span className="font-mono bg-white px-2 py-1">Anywhere</span> is used in questions and negative sentences.</span>
                    </li>
                    <li className="flex gap-2">
                      <span>✓</span>
                      <span><span className="font-mono bg-white px-2 py-1">Nowhere</span> is inherently negative, so avoid using another negative word in the same clause.</span>
                    </li>
                    <li className="flex gap-2">
                      <span>✓</span>
                      <span>All place pronouns are singular and take a singular verb: <span className="italic">Everywhere is beautiful</span> (not "are").</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Summary Card */}
        <Card className="mt-12 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300">
          <CardHeader>
            <CardTitle className="text-2xl">Quick Reference Chart</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-green-300">
                    <th className="border border-green-400 p-3 text-left font-bold">Context</th>
                    <th className="border border-green-400 p-3 text-left font-bold">People</th>
                    <th className="border border-green-400 p-3 text-left font-bold">Things</th>
                    <th className="border border-green-400 p-3 text-left font-bold">Places</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-green-100">
                    <td className="border border-green-200 p-3 font-bold">Positive</td>
                    <td className="border border-green-200 p-3"><span className="font-mono bg-white px-2 py-1">someone</span></td>
                    <td className="border border-green-200 p-3"><span className="font-mono bg-white px-2 py-1">something</span></td>
                    <td className="border border-green-200 p-3"><span className="font-mono bg-white px-2 py-1">somewhere</span></td>
                  </tr>
                  <tr className="hover:bg-green-100">
                    <td className="border border-green-200 p-3 font-bold">Question</td>
                    <td className="border border-green-200 p-3"><span className="font-mono bg-white px-2 py-1">anyone</span></td>
                    <td className="border border-green-200 p-3"><span className="font-mono bg-white px-2 py-1">anything</span></td>
                    <td className="border border-green-200 p-3"><span className="font-mono bg-white px-2 py-1">anywhere</span></td>
                  </tr>
                  <tr className="hover:bg-green-100">
                    <td className="border border-green-200 p-3 font-bold">Negative</td>
                    <td className="border border-green-200 p-3"><span className="font-mono bg-white px-2 py-1">no one</span></td>
                    <td className="border border-green-200 p-3"><span className="font-mono bg-white px-2 py-1">nothing</span></td>
                    <td className="border border-green-200 p-3"><span className="font-mono bg-white px-2 py-1">nowhere</span></td>
                  </tr>
                  <tr className="hover:bg-green-100">
                    <td className="border border-green-200 p-3 font-bold">All/Everyone</td>
                    <td className="border border-green-200 p-3"><span className="font-mono bg-white px-2 py-1">everyone</span></td>
                    <td className="border border-green-200 p-3"><span className="font-mono bg-white px-2 py-1">everything</span></td>
                    <td className="border border-green-200 p-3"><span className="font-mono bg-white px-2 py-1">everywhere</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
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
