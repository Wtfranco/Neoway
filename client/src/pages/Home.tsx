import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-cyan-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-32">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
              English Grammar
            </h1>
            <p className="text-2xl md:text-3xl text-teal-600 font-semibold mb-6">
              By Teacher Thyago Franco
            </p>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
              Master Gerunds, Infinitives, and Indefinite Pronouns with clear explanations in English and Portuguese
            </p>
          </div>

          {/* Hero Image */}
          <div className="mb-12">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/865ivxcPsMZsYvACtuue82/sandbox/OajWrzvjKE2wTfziyXDWcC-img-1_1771979806000_na1fn_aGVyby1iYW5uZXI.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvODY1aXZ4Y1BzTVpzWXZBQ3R1dWU4Mi9zYW5kYm94L09haldyenZqS0Uyd1Rmeml5WERXY0MtaW1nLTFfMTc3MTk3OTgwNjAwMF9uYTFmbl9hR1Z5YnkxaVlXNXVaWEkucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=PuFxGDeoOYYaOnJyhXaJTkqNeRc8w7Gni3TD9wBsjeJQAtZCnNOkQTx9kGuc0kfMWfCFPKOBnVQK3pcFo9T4~~WnRMubWJQ6NvE~q4L2BWxEdlybfMZ0hPEdiSejbGkGONW4LOvOEoWWmL54PVqJXWqV19QZ-MumBKcoLGX1XINpvG60wZ0KcMp8h00LRK7amrUAPcB~TLB-343-SSfMtOYB0~JogVONpnbK-BB8Yaqmi4gobvJMFx6aBuiiHm-xb3F0nLcT6cBTen4FlP5Cux8LgkSuhLkjsdtQCdGH8gkugl5Gmon~lOe8a1cKx-3ekwhED~dESVtD-Uy0KinLNQ__"
              alt="Grammar Teaching Banner"
              className="w-full rounded-2xl shadow-2xl object-cover h-96"
            />
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Gerunds & Infinitives Card */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 border-t-4 border-orange-500">
            <div className="h-48 bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/865ivxcPsMZsYvACtuue82/sandbox/OajWrzvjKE2wTfziyXDWcC-img-2_1771979796000_na1fn_Z2VydW5kcy1pbmZpbml0aXZlcy1ncmFwaGlj.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvODY1aXZ4Y1BzTVpzWXZBQ3R1dWU4Mi9zYW5kYm94L09haldyenZqS0Uyd1Rmeml5WERXY0MtaW1nLTJfMTc3MTk3OTc5NjAwMF9uYTFmbl9aMlZ5ZFc1a2N5MXBibVpwYm1sMGFYWmxjeTFuY21Gd2FHbGoucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=QYFTInlH5jMWJmGzIu0uZPqK3WP6DkMpVGCwJGQSW8BGq0mBLAddvrCqn4gju~SS6GYe1Is7bM5n~Bbnw20qUF0a0bxb-CFTaCVH~taSSyQXpIhRnvOFgFVBKsXEmf5hqs-mwC6zW2rTm1DIJScZqi0~DIz-Di9J3TCp2jgmrKRct2yPW1CPx30QeMbJPFTpL2heYOSAE0Kp6kwo4dYpeZOMB28O3j7Ohf~455KfqfqaUbASdJD6Vl1E9l~DLhfb2xOiUhr0vnCbqagMYoVUdTSuPnnNyyHfaKLeiJGanM2eTOAVtdyztIfDMfqtKWFw~jocJed2-pJOb0jg~NMBmA__"
                alt="Gerunds and Infinitives"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Gerunds & Infinitives</h2>
              <p className="text-gray-700 mb-6">
                Understand the rules behind when to use gerunds (verb + ing) and infinitives (to + verb). Includes analysis of textbook exercises 4a and 4c with detailed explanations in English and Portuguese.
              </p>
              <Button
                onClick={() => setLocation("/gerunds-infinitives")}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Explore Now
              </Button>
            </div>
          </div>

          {/* Indefinite Pronouns Card */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 border-t-4 border-green-500">
            <div className="h-48 bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/865ivxcPsMZsYvACtuue82/sandbox/OajWrzvjKE2wTfziyXDWcC-img-3_1771979801000_na1fn_cHJvbm91bnMtZ3JhcGhpYw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvODY1aXZ4Y1BzTVpzWXZBQ3R1dWU4Mi9zYW5kYm94L09haldyenZqS0Uyd1Rmeml5WERXY0MtaW1nLTNfMTc3MTk3OTgwMTAwMF9uYTFmbl9jSEp2Ym05MWJuTXRaM0poY0docFl3LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=cq4Mf0OQJ-N88V8RxpSbVHM-DxHz~HGW88z6I7IS0MJFZKxiwQyk4Ps2DzF6Ewpuy-FEcjFaQx2j~A5jpEGBfSCeJnINGMHDMAG1xHYPfYPG2Bld-Z8ee0654~dnfh3xw4DxJjI8W6VZWScpmCaBLTrQvto6lNanQRLx4Rc-TgFtLAED88GBZkGXEY8RYpgpY0DnIw39w7mAgfa53zN2B4S6i94QOh~3jb1Jr6DTIRkOtysFeS~YMhqA2PNWrTPpzohl2jf7KHcsZuPyJAxiHFjzGC50kmgp4j9JNmISV~0ScAbRuaIQ1hzkcfhamcwl83qCzPfL~VdnVDgV2jOnUA__"
                alt="Indefinite Pronouns"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Indefinite Pronouns</h2>
              <p className="text-gray-700 mb-6">
                Master the use of indefinite pronouns like someone, anybody, nothing, everywhere, and more. Learn how to use them correctly in English with practical examples and Portuguese explanations.
              </p>
              <Button
                onClick={() => setLocation("/indefinite-pronouns")}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Explore Now
              </Button>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-2xl p-12 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Why This Resource?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Based on Real Textbooks</h3>
              <p className="text-gray-700">
                Content drawn directly from Grammar A and C exercises to match your curriculum
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🇧🇷</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Bilingual Explanations</h3>
              <p className="text-gray-700">
                Learn in English with Portuguese explanations to deepen understanding
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💡</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Clear Rules & Examples</h3>
              <p className="text-gray-700">
                Understand the WHY behind grammar rules, not just memorize patterns
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="mb-2">
            English Grammar for Brazilian Students
          </p>
          <p className="text-sm text-gray-500">
            A comprehensive guide to mastering Gerunds, Infinitives, and Indefinite Pronouns
          </p>
        </div>
      </footer>
    </div>
  );
}
