import { Helmet } from "react-helmet";
import { IBlog } from "../../IInterfaces";
import { ArrowRightOutlined } from "@ant-design/icons";

export default function TemplateSumdan({ data }: { data: IBlog }) {
  return (
    <section title={data.title}>
      <Helmet>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta name="keywords" content={`${data.title}, ${data.slug}`} />
        <link rel="canonical" href="https://kpfi.co.id/informasi" />
        <meta property="og:title" content="KPF INFORMASI" />
        <meta property="og:url" content="https://kpfi.co.id/informasi" />
        <meta
          property="og:image"
          content={data.image || "https://kpfi.co.id/images/logo.png"}
        />
        <meta property="og:site_name" content="KPF INFORMASI" />
        <meta
          name="description"
          content="Koperai Pemasaran Fadillah (KPF) memiliki blog tentang perkembangan kami yang mungkin dibutuhkan oleh pembaca sebagai penyediaan informasi, dan juga sebagai acuan bagaimana perkembangan kami."
        />
        <title>{data.title}</title>
      </Helmet>
      <div className="link-head">
        <a href="/informasi" target="_blank">
          Informasi
        </a>
        <div>
          <ArrowRightOutlined />
        </div>
        <a href={"/informasi/" + data.slug}>{data.title}</a>
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <img
          src={data.image || "/images/book.webp"}
          alt={"Gambar " + data.title}
          className="blog-img"
        />
      </div>
      <div className="blog-title">
        <h1>{data.title.toUpperCase()}</h1>
      </div>
      <div className="creator">
        <img src="/images/logo.png" alt="KPF Logo" width={50} />
        <div>
          <div>Koperasi Pemasaran Fadillah</div>
          <div>Tanggal : {data.created_at}</div>
        </div>
      </div>
      <article title={data.title} className="blog-body">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore,
          porro dignissimos reprehenderit provident animi, fuga dolores modi
          neque ipsa minima perferendis. Repellat eligendi quo at magnam cumque
          itaque ipsum voluptatem expedita odit! Autem unde natus veritatis
          ducimus, labore in aperiam ut pariatur nihil culpa eius harum sit
          magnam beatae officia tenetur aliquam porro assumenda reprehenderit
          adipisci modi vitae! Unde reprehenderit distinctio libero doloremque
          officiis similique perspiciatis harum eius, minus autem molestiae
          repellendus accusamus cum. Alias repellat totam delectus illo quas
          quam corporis incidunt reiciendis id doloremque iste ad quis,
          accusamus molestiae, velit beatae error officiis architecto.
          Praesentium ullam sed tempore consequatur reiciendis quod soluta
          doloremque non, alias voluptate obcaecati facere sint iste dolor
          possimus! Omnis facilis aliquam, ad aliquid voluptatum alias quod
          repellat ducimus nihil debitis. Quasi, impedit hic aliquid, obcaecati
          quas in earum quaerat quos numquam eum id officia corporis corrupti
          iste soluta ratione commodi pariatur doloribus. Error ipsa iste
          voluptate, rerum porro delectus sed, quas voluptatem maiores ab nemo
          eaque rem laborum. Iste eaque eum recusandae earum dignissimos nisi
          provident molestiae asperiores officia consectetur amet itaque
          architecto, perferendis pariatur laborum porro ipsa a accusantium
          mollitia. Ullam, earum? Repellendus, corrupti iste. Quo quisquam a ex
          reprehenderit mollitia enim quae accusantium vitae nemo architecto
          delectus incidunt qui corporis, iste, quaerat culpa at repellendus
          eligendi, quis amet sunt dolores. Iste eum in sunt sit dolorum! Nam
          suscipit architecto ab omnis accusantium accusamus obcaecati nostrum
          aperiam, odio, sunt ex exercitationem, fugiat explicabo quo? Nisi
          distinctio similique, in sint officiis blanditiis tempora et modi
          perferendis ipsa qui, quod voluptas alias accusantium facilis illum.
          Blanditiis, deleniti quibusdam porro eius tenetur dicta ipsum cum
          quisquam iste tempore harum praesentium, temporibus modi id odit
          provident assumenda voluptatibus sunt! Eaque suscipit et est sit enim
          excepturi ex. Molestiae esse laborum sint, accusamus, dolores amet
          quia inventore harum sed perferendis cupiditate doloremque dolore quam
          ratione ea dolorum nostrum unde nobis perspiciatis pariatur
          architecto! Quaerat illo exercitationem voluptates unde amet labore
          perspiciatis qui in, adipisci nostrum aliquam et architecto sit
          dolorum harum tempore ipsum pariatur dolores quasi totam doloremque! A
          delectus veritatis ad et soluta dolores eius aspernatur dicta tempore,
          beatae doloribus, aliquid in ducimus id harum, totam nostrum qui
          facilis optio? Provident, fugiat explicabo facere repudiandae eos amet
          aliquid nesciunt. Deserunt expedita quisquam mollitia inventore maxime
          dignissimos officiis doloribus in consectetur obcaecati velit officia
          excepturi, ab facilis vitae iusto voluptates assumenda fugit hic sint
          sed magnam rem voluptatibus. Fuga explicabo quis voluptates, eius
          expedita accusamus sunt molestiae possimus saepe iure temporibus,
          provident voluptatum dolorem officiis soluta quo. Eum nostrum
          doloribus amet nemo reiciendis iusto unde, animi harum eligendi earum
          temporibus exercitationem laudantium perferendis quaerat impedit
          atque, officiis totam vitae modi repudiandae adipisci. Dolorum
          temporibus architecto ab sed iste. Dignissimos officiis minus a
          deleniti consequuntur magnam aperiam soluta odit, eius aut, magni
          veniam hic voluptates tenetur odio. Pariatur cum nemo, aperiam esse
          ducimus mollitia, nam repudiandae dolore perspiciatis deleniti quidem
          tenetur incidunt veritatis assumenda, suscipit vero natus illum
          voluptates voluptatum facere id dicta voluptate. Ab quam assumenda
          odit consectetur?
        </p>
      </article>
    </section>
  );
}
