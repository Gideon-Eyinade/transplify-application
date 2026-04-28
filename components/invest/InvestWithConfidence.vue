<template>
  <div class="component-section--container">
    <div class="component-section--header">
      <p>Invest With Confidence</p>

      <span> We make investment easy and accessible</span>
    </div>

    <div class="component-section--sub-container">
      <div class="component-section">
        <p>Simplified Investment Process</p>
        <span>
          We streamline the investment process, making it accessible to
          everyone. Our intuitive online platform and dedicated support team
          ensure a smooth and straightforward experience
        </span>

        <img
          src="~/assets/icons/general/simplified.svg"
          style="
            width: 290px;
            height: 180px;
            align-self: flex-end;
            margin-top: 1rem;
          "
        />
      </div>
      <div class="component-section">
        <p>Expert Guidance & Support:</p>
        <span>
          Investing can be complex. Our team of expert advisors provides
          personalized guidance and support, helping you navigate the investment
          landscape with confidence.
        </span>

        <img
          src="~/assets/icons/general/expert.svg"
          style="
            width: 290px;
            height: 180px;
            align-self: flex-end;
            margin-top: 1rem;
          "
        />
      </div>
      <div class="component-section">
        <p>Transparent Fees & Charges</p>
        <span>
          We believe in complete transparency. Our fee structure is clearly
          outlined, with no hidden charges or surprises. You know exactly what
          you're paying for, empowering you to make informed decisions.
        </span>

        <img
          src="~/assets/icons/general/transparent.svg"
          style="
            width: 290px;
            height: 180px;
            align-self: flex-end;
            margin-top: 1rem;
            object-fit: cover;
          "
        />
      </div>
    </div>
  </div>
</template>

<script setup>
const productList = [
  {
    title: "Fixed Deposit",
    body: "Secure your investment with Flamestar Fixed Deposit.  Earn attractive interest rates on your funds with a guaranteed return at maturity. This low-risk option provides stability and capital preservation.  Open your Fixed Deposit account today.",
  },
  {
    title: "Asset Management",
    body: "Let Flamestar expertly manage your investment portfolio. Our experienced team tailors a strategy to meet your financial goals and risk tolerance, providing regular performance reports and ongoing support. ",
  },
  {
    title: "Commercial Papers",
    body: " Access short-term, high-yield investment opportunities with Flamestar Commercial Papers.  These unsecured promissory notes offer competitive returns and liquidity for investors seeking short-term gains",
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
  font-size: 64px;
  color: #133667;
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
  color: #000000;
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
  padding: 48px 32px 0px;
  width: calc((100% - 40px) / 3);
  transition: 0.4s;
  background: #f6fdff;
  border-radius: 16px;
  box-shadow: 0px 4px 14px 0px #0000000d;
  position: relative;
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
