<template>
  <div>
    <subHeader :title="`لماذا تختارنا`" />
    <!-- <div class="loading_page section_loading" v-if="loadingPage">
      <div class="loader"></div>
    </div> -->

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
    return { title: this.$t(`لماذا تختارنا`) };
  },
};
</script>
