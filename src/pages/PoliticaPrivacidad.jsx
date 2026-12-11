import { openCookieSettings } from '../lib/analytics';

export default function PoliticaPrivacidad() {
  return (
    <div className="w-full bg-[#f6f8fa] font-sans antialiased text-[#2B017C] py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-12 border border-gray-150 shadow-sm space-y-8 text-left">
        
        {/* Title */}
        <div className="border-b border-gray-100 pb-6 space-y-2">
          <h1 className="text-3xl md:text-[40px] font-bold font-display uppercase tracking-tight text-[#2B017C]">
            Política de Privacidad
          </h1>
          <p className="text-xs font-bold text-[#6F2BCC] uppercase tracking-wider font-sans">
            On Site Diagnostic SAS
          </p>
        </div>

        {/* Intro */}
        <p className="text-gray-600 text-sm md:text-base leading-relaxed font-sans font-medium">
          El presente documento establece los términos en que On Site Diagnostic SAS usa y protege la información que es proporcionada por sus usuarios al momento de utilizar su sitio web. Esta compañía está comprometida con la seguridad de los datos de sus usuarios. Cuando le pedimos llenar los campos de información personal con la cual usted pueda ser identificado, lo hacemos asegurando que sólo se empleará de acuerdo con los términos de este documento. Sin embargo, esta Política de Privacidad puede cambiar con el tiempo o ser actualizada, por lo que le recomendamos y enfatizamos revisar continuamente esta página para asegurarse que está de acuerdo con dichos cambios.
        </p>

        {/* Sections */}
        <div className="space-y-6">
          
          <div className="space-y-2">
            <h3 className="text-lg font-bold font-display text-[#2B017C] uppercase tracking-wide">
              Información que es recogida
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Nuestro sitio web podrá recoger información personal por ejemplo: Nombre, información de contacto como su dirección de correo electrónica e información demográfica. Así mismo cuando sea necesario podrá ser requerida información específica para procesar algún pedido o realizar una entrega o facturación.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-bold font-display text-[#2B017C] uppercase tracking-wide">
              Uso de la información recogida
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Nuestro sitio web emplea la información con el fin de proporcionar el mejor servicio posible, particularmente para mantener un registro de usuarios, de pedidos en caso que aplique, y mejorar nuestros productos y servicios. Es posible que sean enviados correos electrónicos periódicamente a través de nuestro sitio con ofertas especiales, nuevos productos y otra información publicitaria que consideremos relevante para usted o que pueda brindarle algún beneficio; estos correos electrónicos serán enviados a la dirección que usted proporcione y podrán ser cancelados en cualquier momento.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed font-semibold">
              On Site Diagnostic SAS está altamente comprometido para cumplir con el compromiso de mantener su información segura. Usamos los sistemas más avanzados y los actualizamos constantemente para asegurarnos que no exista ningún acceso no autorizado.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-bold font-display text-[#2B017C] uppercase tracking-wide">
              Cookies
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Una cookie se refiere a un fichero que es enviado con la finalidad de solicitar permiso para almacenarse en su ordenador, al aceptar dicho fichero se crea y la cookie sirve entonces para tener información respecto al tráfico web, y también facilita las futuras visitas a una web recurrente. Otra función que tienen las cookies es que con ellas las web pueden reconocerte individualmente y por tanto brindarte el mejor servicio personalizado de su web.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              Nuestro sitio web emplea las cookies para poder identificar las páginas que son visitadas y su frecuencia. Esta información es empleada únicamente para análisis estadístico y después la información se elimina de forma permanente. Usted puede eliminar las cookies en cualquier momento desde su ordenador. Sin embargo las cookies ayudan a proporcionar un mejor servicio de los sitios web, estás no dan acceso a información de su ordenador ni de usted, a menos de que usted así lo quiera y la proporcione directamente. Usted puede aceptar o negar el uso de cookies, sin embargo la mayoría de navegadores aceptan cookies automáticamente pues sirve para tener un mejor servicio web. También usted puede cambiar la configuración de su ordenador para declinar las cookies. Si se declinan es posible que no pueda utilizar algunos de nuestros servicios.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              En concreto, este sitio utiliza Google Analytics (cookies de analítica, para medir de forma estadística las visitas y el uso del sitio) y Google Ads (cookies de publicidad, para medir la efectividad de nuestras campañas y mostrar anuncios relevantes), servicios prestados por Google LLC, así como el píxel de Meta (cookies de publicidad, para medir y optimizar nuestras campañas en Facebook e Instagram), servicio prestado por Meta Platforms, Inc. Las cookies de analítica están activas desde su primera visita, con fines exclusivamente estadísticos, y puede desactivarlas pulsando «Rechazar» o «Configurar» en el aviso de cookies. Las cookies de publicidad solo se activan si usted las acepta. Puede cambiar su decisión en cualquier momento. Más información sobre cómo Google usa los datos en{' '}
              <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="text-[#2B017C] font-semibold underline">policies.google.com</a>{' '}y sobre cómo Meta los usa en{' '}
              <a href="https://www.facebook.com/privacy/policies/cookies/" target="_blank" rel="noreferrer" className="text-[#2B017C] font-semibold underline">facebook.com/privacy</a>.
            </p>
            <button
              type="button"
              onClick={openCookieSettings}
              className="mt-1 rounded-full border-2 border-[#2B017C] px-4 py-1.5 text-sm font-bold text-[#2B017C] hover:bg-[#2B017C]/5 transition-colors"
            >
              Configurar cookies
            </button>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-bold font-display text-[#2B017C] uppercase tracking-wide">
              Enlaces a Terceros
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Este sitio web pudiera contener enlaces a otros sitios que pudieran ser de su interés. Una vez que usted dé clic en estos enlaces y abandone nuestra página, ya no tenemos control sobre el sitio al que es redirigido y por lo tanto no somos responsables de los términos o privacidad ni de la protección de sus datos en esos otros sitios terceros. Dichos sitios están sujetos a sus propias políticas de privacidad por lo cual es recomendable que los consulte para confirmar que usted está de acuerdo con estas.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-bold font-display text-[#2B017C] uppercase tracking-wide">
              Control de su información personal
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              En cualquier momento usted puede restringir la recopilación o el uso de la información personal que es proporcionada a nuestro sitio web. Cada vez que se le solicite rellenar un formulario, como el de alta de usuario, puede marcar o desmarcar la opción de recibir información por correo electrónico. En caso de que haya marcado la opción de recibir nuestro boletín o publicidad usted puede cancelarla en cualquier momento.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              Esta compañía no venderá, cederá ni distribuirá la información personal que es recopilada sin su consentimiento, salvo que sea requerido por un juez con una orden judicial.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed font-semibold">
              On Site Diagnostic SAS se reserva el derecho de cambiar los términos de la presente Política de Privacidad en cualquier momento.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
