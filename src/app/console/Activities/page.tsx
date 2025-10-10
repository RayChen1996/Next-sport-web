"use client";
import React from "react";
import { useState } from "react";
import { CldUploadWidget } from "next-cloudinary";
import Image from "next/image";
export default function Page() {
  const [imageUrl, setImageUrl] = useState("");
  return (
    <div style={{ padding: 20 }}>
      <h1>Next.js + Cloudinary 圖片上傳</h1>

      <CldUploadWidget
        uploadPreset="unsigned_preset" // 或用有簽名的方式
        onSuccess={(result) => {
          console.log("Upload success:", result);
          // if (result && result.info && result.info.secure_url) {
          //   setImageUrl(result.info.secure_url);
          // } else {
          //   console.error("上傳成功，但 secure_url 不存在", result);
          // }
          if (result.event === "success") {
            if (
              result.info &&
              typeof result.info !== "string" &&
              result.info.secure_url
            ) {
              setImageUrl(result.info.secure_url);
            } else {
              console.error("上傳失敗或 secure_url 不存在", result.info);
              // 這裡可以添加錯誤處理的邏輯，例如顯示錯誤訊息給使用者
            }
          }
        }}
        onError={(error, result) => {
          console.error("Upload error:", error, result);
          // 這裡可以添加錯誤處理的邏輯，例如顯示錯誤訊息給使用者
        }}
        // onUpload={(result) => {
        //   console.log(result);
        //   if (result.event === "success") {
        //     if (
        //       result.info &&
        //       typeof result.info !== "string" &&
        //       result.info.secure_url
        //     ) {
        //       setImageUrl(result.info.secure_url);
        //     } else {
        //       console.error("上傳失敗或 secure_url 不存在", result.info);
        //       // 這裡可以添加錯誤處理的邏輯，例如顯示錯誤訊息給使用者
        //     }
        //   }
        // }}
      >
        {({ open }) => (
          <button
            onClick={() => open()}
            style={{
              padding: "8px 16px",
              backgroundColor: "#0070f3",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            上傳圖片
          </button>
        )}
      </CldUploadWidget>

      {imageUrl && (
        <div style={{ marginTop: 20 }}>
          <label>
            圖片網址：
            <input
              type="text"
              value={imageUrl}
              readOnly
              style={{ width: "100%", padding: "8px", marginTop: "4px" }}
            />
          </label>
          <div style={{ marginTop: 10 }} className="relative">
            <Image
              src={imageUrl}
              alt="Uploaded"
              fill
              className="aspect-square"
            />
          </div>
        </div>
      )}
    </div>
  );
}
