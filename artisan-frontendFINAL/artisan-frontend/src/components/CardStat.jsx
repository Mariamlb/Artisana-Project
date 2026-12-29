import React from "react";

export default function CardStat({ title, value }) {
  return (
    <div 
      className="transition-all duration-300"
      style={{
        background: "#ffffff",
        borderRadius: "24px", 
        boxShadow: "0 10px 30px rgba(197, 109, 63, 0.05)", 
        border: "1px solid #f0ece8", 
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between", 
        minHeight: "160px", 
        /* 🟢 زدنا الـ padding هنا وبوحدو باش نضمنو الكتابة تدخل لداخل وماتلصقش ف الحافة */
        padding: "28px 24px 28px 28px", 
        boxSizing: "border-box",
        width: "100%"
      }}
    >
      {/* Title : Gris doux et espacé */}
      <h2 
        style={{
          color: "#8a8478",
          fontSize: "12px",
          fontWeight: "600",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          margin: 0,
          padding: 0
        }}
      >
        {title}
      </h2>

      {/* 🟢 هاد الـ div مجموع فيه الرقم والخط ومنظم بـ padding داخلي مريح */}
      <div style={{ 
        display: "flex", 
        flexDirection: "column", 
        gap: "14px", 
        marginTop: "auto",
        /* 🟢 كنزيدو نأكدو عليه يبعد من الحافة التحتانية واليسرية */
        paddingLeft: "4px",
        paddingBottom: "4px"
      }}>
        {/* Valeur : Terracotta vif */}
        <p 
          style={{
            color: "#c56d3f", 
            fontSize: "3rem", 
            fontWeight: "700",
            fontFamily: "Georgia, serif", 
            margin: 0,
            lineHeight: "1" /* 🟢 كيمنع الرقم يتمدد وهمياً لتحت */
          }}
        >
          {value}
        </p>

        {/* الخط التزييني الصغير جاي دابا محمي وسط الـ div ومستحيل يخرج */}
        <div style={{ 
          width: "35px", 
          height: "3px", 
          background: "#c56d3f", 
          opacity: 0.3,
          borderRadius: "2px"
        }}></div>
      </div>
    </div>
  );
}