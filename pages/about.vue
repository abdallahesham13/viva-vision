<template>
  <div>
    <subHeader :title="`من نحن`" />
    <!-- <div class="loading_page section_loading" v-if="loadingPage">
      <div class="loader"></div>
    </div> -->

    <home-about
      :data="homeData.abouts"
      style="background-image: none !important"
    />
    <section class="w-full relative z-10 bg-cover bg-no-repeat">
      <div class="container">
        <div
          class="grid lg:grid-cols-2 grid-cols-1 gap-4 mt-10 justify-center items-center place-items-center"
        >
          <div
            class="our-vision relative card-curve w-full h-[320px] py-10 px-5 flex flex-col justify-center items-center gap-4"
          >
            <div
              class="image-contain absolute w-[120px] min-h-[120px] bg-[#F3F6F8] flex justify-center items-center rounded-full"
            >
              <img
                :src="homeData?.visions?.image"
                class="card-img w-[50%] h-[50%] object-contain object-center"
                loading="lazy"
                :alt="$t(`app.title`)"
              />
            </div>
            <div
              class="w-full rounded-[16px] py-10 px-5 flex flex-col justify-center items-center gap-4 bg-[#F3F6F8]"
            >
              <h2 class="text-dark lg:text-2xl text-xl font-bold">
                {{ homeData?.visions?.title }}
              </h2>
              <p
                v-html="homeData?.visions?.description"
                class="text-semiDark lg:text-base text-sm font-normal text-center"
              ></p>
            </div>
          </div>
          <div
            class="our-message relative card-curve w-full h-[320px] py-10 px-5 flex flex-col justify-center items-center gap-4"
          >
            <div
              class="image-contain absolute w-[120px] min-h-[120px] bg-[#F3F6F8] flex justify-center items-center rounded-full"
            >
              <img
                :src="homeData?.messages?.image"
                class="card-img w-[50%] h-[50%] object-contain object-center"
                loading="lazy"
                :alt="$t(`app.title`)"
              />
            </div>
            <div
              class="w-full rounded-[16px] py-10 px-5 flex flex-col justify-center items-center gap-4 bg-[#F3F6F8]"
            >
              <h2 class="text-dark lg:text-2xl text-xl font-bold">
                {{ homeData?.messages?.title }}
              </h2>
              <p
                v-html="homeData?.messages?.description"
                class="text-semiDark lg:text-base text-sm font-normal text-center"
              ></p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <div class="container my-10">
      <div class="titles text-center my-5">
        <div
          class="flex justify-center items-center content-center text-center gap-4"
        >
          <h2 class="text-dark lg:text-4xl text-xl font-semibold">
            لماذا تختار مجمع فيفا فيجن الطبي؟
          </h2>
        </div>
      </div>
      <div
        class="grid lg:grid-cols-2 grid-cols-1 gap-6 mt-10 justify-start items-start place-items-start"
      >
        <div
          v-for="(advantage, i) in advantages"
          :key="i"
          class="box w-full text-start relative z-10 p-10 rounded-2xl flex justify-between items-start gap-4 bg-[#F3F6F8]"
        >
          <div class="details flex flex-col justify-start items-start gap-2">
            <span class="number text-primary font-bold lg:text-xl text-base">
              {{ advantage.title }}
            </span>
            <span
              class="text-semiDark text-right font-normal lg:text-base text-xs"
            >
              {{ advantage.desc }}
            </span>
          </div>
          <div class="min-w-[56px] h-[56px] flex justify-center items-center">
            <span class="count text-primary text-4xl">
              {{ advantage.count }}</span
            >
          </div>
        </div>
      </div>
    </div>
    <home-contact />
  </div>
</template>

<script>
export default {
  layout: `home`,
  scrollToTop: true,

  components: {
    subHeader: () => import(`@/components/core/subHeader`),
    homeAbout: () => import(`@/components/home/home-about`),
    homeContact: () => import(`@/components/home/home-contact`),
  },

  data() {
    return {
      advantages: [
        {
          count: `01`,
          title: `خبرة طبية متخصصة`,
          desc: ` أطباء واستشاريون في طب وجراحة العيون، مع خبرة في عمليات تصحيح النظر، الماء الأبيض، والزرق والشبكية.`,
        },
        {
          count: `02`,
          title: ` تقنيات حديثة في تصحيح النظر وجراحات العيون`,
          desc: ` اعتماد تقنيات LASIK وPRK، وأجهزة ليزر متقدمة لفحص القرنية والشبكية وإجراء الجراحات بدقة عالية. `,
        },
        {
          count: `03`,
          title: `رعاية شاملة للكبار والأطفال`,
          desc: ` من فحص نظر بسيط إلى متابعة أمراض مزمنة، مرورًا بعلاج الحول لدى الأطفال وانخفاض الرؤية.`,
        },
        {
          count: `04`,
          title: `خدمة إنسانية وخصوصية عالية`,
          desc: `بيئة مريحة، وطاقم تمريض واستقبال مدرَّب على التعامل الحساس مع مرضى العيون واحتياجاتهم الخاصة.`,
        },
      ],
    };
  },

  computed: {
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
  },

  head() {
    return { title: this.$t(`من نحن`) };
  },
};
</script>
