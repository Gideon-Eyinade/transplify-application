<template>
  <div class="component-section--container">
    <div class="component-section--header">
      <p>Our Investment Products</p>

      <span>
        We provide access to secure and rewarding investment opportunities
        tailored to meet your specific needs and risk tolerance..</span
      >
    </div>

    <div class="component-section--sub-container">
      <div
        class="component-section"
        v-for="(product, index) in productList"
        :key="index"
      >
        <p>
          {{ product.title }}
        </p>
        <span>
          {{ product.body }}
        </span>

        <NuxtLink to="" class="learn-more">
          Learn more <img src="~/assets/icons/general/arrow-right.svg" />
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
const productList = [
  {
    title: "Asset Managemennt",
    body: "Let Flamestar expertly manage your investment portfolio. Our experienced team tailors a strategy to meet your financial goals and risk tolerance, providing regular performance reports and ongoing support. xs",
  },
  {
    title: "Fixed deposits",
    body: "Secure your investment with Flamestar Fixed Deposit.  Earn attractive interest rates on your funds with a guaranteed return at maturity. This low-risk option provides stability and capital preservation.  Open your Fixed Deposit account today.",
  },
  {
    title: "Commercial Papers",
    body: " Access short-term, high-yield investment opportunities with Flamestar Commercial Papers.  These unsecured promissory notes offer competitive returns and liquidity for investors seeking short-term gains",
  },
  {
    title: "Savings",
    body: "Grow your savings effortlessly with Flamestar high-yield savings accounts. Earn competitive interest rates on your deposits, making it easy to build your financial future.",
  },
  {
    title: "USD/EURO Bonds",
    body: "Access short-term, high-yield investment opportunities with Flamestar Commercial Papers.  These unsecured promissory notes offer competitive returns and liquidity for investors seeking short-term gains",
  },
  {
    title: "Treasure Bills",
    body: "Invest in secure, short-term government debt securities with Flamestar Treasury Bill offerings. These are considered low-risk and highly liquid investments, ideal for preserving capital and earning interest.",
  },
];
</script>

<style scoped>
.component-section--container {
  display: flex;
  flex-direction: column;
  gap: 36px;
  padding: 2rem 6rem;
}
.component-section--header {
  margin-bottom: 2rem;
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: center;
  justify-content: center;
}

.component-section--header p {
  font-weight: 700;
  font-size: 60px;
  color: #0d2244;
  /* letter-spacing: -1.7px; */
  line-height: 72px;
  text-align: center;
}

.component-section--header span {
  font-family: "Lexend";
  font-weight: 400;
  font-size: 18px;
  line-height: 26px;
  letter-spacing: -0.2px;
  text-align: center;
  color: var(--text-base-static-dark-secondary, #0f132499);
  width: 60%;
}
.component-section--sub-container {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  row-gap: 24px;
  width: 100%;
}

.component-section {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 20px;
  padding: 48px 32px;
  width: calc((100% - 40px) / 3);
  transition: 0.4s;
  background: #f6fdff;
  border-radius: 16px;
  box-shadow: 0px 4px 14px 0px #0000000d;
}

.component-section p {
  color: #133a9a;
  font-weight: 600;
  font-size: 24px;
  line-height: 32px;
}

.component-section span {
  font-family: "Lexend";
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: -0.2px;
  color: var(--text-base-secondary, #0f132499);
}

.learn-more {
  font-family: "Lexend";
  font-weight: 500;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: -0.2px;
  color: #1056ae;
  display: flex;
  gap: 6px;
  cursor: pointer;
  align-self: flex-start;
}

.learn-more:hover {
  text-decoration: underline;
  transition: 0.4s ease-in-out;
}

@media screen and (max-width: 1024px) {
  .component-section--container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 21px;
    margin: 1rem;
  }
  .component-section--header {
    text-align: center;
    font-family: "Proxima Nova Lt";
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 24px; /* 150% */
    margin-bottom: 0rem;
    width: 80%;
  }
  .component-section--sub-container {
    gap: 21px;
    padding: 0rem 0.5rem;
    display: flex;
    flex-direction: column;
  }
  .component-section {
    width: 100%;
    padding: 50px 16px;
    gap: 10px;
  }
  .component-section p {
    /* color: #fff; */
    text-align: center;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 24px; /* 200% */
  }

  .component-section span {
    font-size: 14px;
  }
  .component-section img {
    width: 30px;
    height: 30px;
  }
}
</style>
