# ImgMark Privacy Policy

Version: 1.0
Effective date: July 29, 2026
Last updated: December 14, 2026

ImgMark (the “app”) is an on-device image watermarking tool for iPhone, iPad, and Mac. It is developed and provided by Eric Li (李浩坤, the “developer” or “we”).

We value your privacy and the security of your personal information. This policy explains what the app processes on your device, why and how it processes that information, how long it keeps the information, and how you can manage your information and permissions.

## 1. Important information

The current version of ImgMark processes data on your device and minimizes the data it uses.

- It does not require an account or sign-in.
- We do not operate a server for the app. The app does not upload your selected original images, watermarked images, filenames, image metadata, or watermark text to the developer.
- It contains no ads, behavioral analytics, user profiling, cross-app tracking, or third-party analytics SDKs.
- It does not use iCloud or other cloud services to sync your images or watermark templates.
- It does not read your entire photo library. It processes only the images you choose using the system photo picker or file picker.
- We do not sell, rent out, or otherwise provide your images or watermark content to third parties.

Apple’s definition of “data collection” focuses on whether data is sent off the device and remains accessible to the developer or a third party. Under that definition, the current version does not collect data from the app. To watermark, export, save, or share images at your request, the app processes the images you select and the related settings on your device, as described below.

## 2. Information the app processes on your device

### 1. Images you select

When you tap “Select Image,” choose a file on Mac, or drag an image into the app, the app reads the image you specify to decode it, preview the watermark, and export the result.

An image may contain someone’s likeness, information from an identity document, location data, or other personal or sensitive personal information. You decide whether to select an image and which image to select. The app does not scan, recognize, or index your photo library on its own or send image contents to the developer.

The app may read metadata such as image dimensions, format, and orientation locally to display and process the image correctly. It does not upload this information. By default, the current version strips original metadata such as EXIF and GPS data when creating a watermarked image and normalizes the exported image’s orientation.

### 2. Watermark text and style settings

You can enter watermark text and adjust the color, opacity, font size, weight, angle, density, layout, position, and spacing. The app uses this information only to generate previews and watermarked images.

When you save a template or successfully export an image, the app stores up to five recently used watermark configurations on your device. These contain the following information.

- Watermark text
- Style settings such as color, opacity, font size, weight, rotation angle, density, layout, position, and spacing
- The time the configuration was last used
- A randomly generated identifier to distinguish local templates

Local templates do not contain original or watermarked images, image filenames, or file paths. They do not sync to other devices.

Avoid entering sensitive information unrelated to the purpose of your watermark, such as ID numbers, contact details, account credentials, financial account details, or health information.

### 3. Temporary export files

To save or share an image, the app creates a watermarked JPEG or PNG in the local temporary directory that the operating system assigns to the app.

The app usually replaces or deletes temporary exports before the next export and removes temporary exports left over from a previous session the next time it starts. If the app closes unexpectedly, temporary files may remain briefly until cleanup. The operating system may also remove them as part of its storage management.

### 4. Information you send when requesting support

If you contact us at the email address listed in this policy, we receive the email address, message, and attachments you choose to share. We use this information only to answer inquiries, handle complaints, troubleshoot problems, and keep necessary records of correspondence.

We generally delete or anonymize support emails within 12 months after resolving the matter, unless the law requires otherwise, we need to preserve evidence in a dispute, or you separately consent. Please leave out any original images of identity documents, account credentials, or other sensitive information unrelated to the issue.

## 3. Device permissions and system features

The app uses system permissions or file access only when needed for the feature you choose to use.

| System feature or permission | Purpose | When and how it is used | What happens if you decline |
| --- | --- | --- | --- |
| System photo picker | Select an image to watermark | Appears only when you tap “Select Image.” The app can read only the image you select and cannot read your entire photo library. | The app cannot process images you have not selected. You can still view other screens. |
| Permission to add to Photos (iOS/iPadOS) | Save a watermarked image you export to the Photos app | Requested only when you tap “Save to Photos.” It allows the app to add an image and does not allow it to browse or read your entire photo library. | You cannot save directly to Photos. You can still use system sharing. |
| File access (macOS) | Open images you select or drag into the app and save the result where you choose | You select the files and locations through the system file picker, save dialog, or drag and drop. | The app cannot read or save files you have not authorized. |
| System sharing | Send a watermarked export to the app, contact, or service you choose | Happens only after you tap “Share” and select a destination in the system share sheet. | On-device editing and other ways of exporting are still available. |

You can review or change the app’s Photos permissions in system settings at any time. Revoking permission does not affect images you previously saved or shared.

## 4. Information we do not collect

The current version does not use the app to collect any of the following information for the developer or servers under the developer’s control.

- Original images, exported images, image filenames, file paths, or image metadata
- Watermark text, templates, or styles
- Names, phone numbers, contacts, communications, or precise location
- Apple Accounts, payment accounts, or passwords
- Advertising identifiers or device identifiers used for cross-app tracking
- Behavioral analytics such as clicks or time spent
- Data for ad delivery, user profiling, or automated decision-making

The app does not silently access your photos, files, or other protected resources in the background.

## 5. Sharing, transfer, and public disclosure

Because the app does not upload your images, watermark text, or local templates to the developer, we cannot access them remotely and do not share, transfer, or publicly disclose them.

When you use system sharing, the operating system sends the watermarked image to the app, contact, or service you choose. The recipient’s terms of service and privacy policy govern how it handles the image. Check the image and its intended recipient before sharing.

When you save a watermarked image to Photos, the file system, a backup service, or another location, you and the relevant operating system or service manage that copy. The app’s temporary storage no longer covers it.

## 6. Third-party SDKs and Apple system services

The current version does not include third-party SDKs for advertising, analytics, sign-in, payments, cloud storage, or crash analysis.

The Apple operating system or the App Store provides app distribution, system photo selection, saving to Photos, file access, and system sharing. Apple may independently process information related to the App Store, device diagnostics, or system services according to your device settings and its own privacy policy. The developer does not obtain your Apple Account password, complete payment information, or photos you did not select through the app. [Apple Privacy Policy](https://www.apple.com/legal/privacy/)

If you select a third-party app or service in the system share sheet, it receives only the watermarked image you specified, after you confirm sharing. We do not control how that third party handles it.

## 7. Where information is stored and how long we keep it

### 1. Original images

- On iOS and iPadOS, the app processes your selected image data in device memory only while it is running. The app does not separately save original images on a developer server.
- On macOS, the app reads the original files you select or drag into it. It does not move, delete, or upload the originals without your authorization.
- When you quit the app, the operating system reclaims the memory holding image data. You continue to manage originals saved in Photos or the file system.

### 2. Watermark templates

The app stores up to five recent watermark configurations in its local preferences on the current device until you clear the app’s data or remove the relevant app data. The developer cannot access this data on your device or view or delete it remotely on your behalf.

To remove the data, you can take any of the following steps.

- Delete the app and its local data.
- Use the operating system’s app storage or data management tools, where available.
- Email us at the address in this policy for help locating and clearing the app’s preferences on Mac.

Using “Offload App” or another system option that keeps app data may leave some local data in place. This depends on the operating system’s features and the option you choose.

### 3. Temporary export files

Temporary export files usually remain until the next export, cleanup when the app next starts, or cleanup by the operating system, whichever happens first. This cleanup does not affect copies you have saved or shared elsewhere. To remove those copies, delete them where they are stored.

### 4. International transfers

The current version has no developer-operated server. The developer does not transfer your images, watermark text, or local templates abroad.

## 8. Your rights and choices

You can manage information related to the app in the following ways.

- **Choose what to provide.** You decide whether to provide an image, which image to use, and what watermark text to enter.
- **Access and correct information.** You can view and edit the current watermark text and style in the app.
- **Delete data.** You can delete saved or shared images and clear local templates and app data as described in Section 7.
- **Revoke permission.** You can turn off the app’s Photos permission in system settings.
- **Stop processing.** You can stop editing, quit the app, or delete it at any time.
- **Ask questions or make a complaint.** You can email us at the address in this policy.

The app has no account system or account deletion process. We do not hold your images, watermark text, or local templates, so we cannot remotely provide copies, correct them, or delete them for you. You can use the same email address to request access to, correction of, or deletion of information you sent us. We will verify your connection to the relevant messages and handle your request as required by law.

We usually respond within 15 business days of receiving a valid request, unless applicable laws or regulations provide otherwise.

## 9. Information security

We take the following steps to reduce information security risks.

- We perform core image processing on your device.
- We do not operate a server to receive images or templates.
- We use Apple’s system photo picker and file picker to limit access.
- We do not include advertising, tracking, or third-party data analytics SDKs.
- We remove original image metadata during export by default.
- We regularly clean up temporary export files.

No internet or information system is completely secure. Keep your device, system passcode, and exported files secure. Before sharing images that contain identity documents, people’s likenesses, or other sensitive content, check the watermark text and the recipient.

## 10. Protection of minors

The app is a general-purpose image tool. It is not directed specifically at minors and does not actively determine users’ ages or collect age information.

Children under 14 should use the app under the guidance of a parent or other guardian, who should decide whether to process or share the images. If a guardian believes a minor sent us inappropriate information through our support email, they can contact us to request deletion.

## 11. Scope of this policy

This policy applies to the features offered by the current version of ImgMark on iOS, iPadOS, and macOS.

This policy does not cover the following.

- Third-party apps or services you select in the system share sheet
- External websites or services you access on your own
- The App Store, iCloud, device diagnostics, or other system services that Apple provides independently and for which Apple determines the purposes and means of processing

Consult the relevant third party’s privacy policy to learn how it handles information.

## 12. Updates to this policy

We may update this policy in response to changes in laws, regulations, regulatory requirements, or product features. When we do, we will revise the update date at the top of the policy.

If an update introduces online data collection, cloud sync, accounts, advertising, or analytics SDKs, or materially changes the purposes, methods, types, or retention periods for personal information processing, we will notify you in the app or through another prominent notice. Where the law requires renewed consent, we will obtain it separately before the relevant processing begins.

Without your consent, we will not use information we have already obtained for a new purpose that is neither directly nor reasonably related to the original purpose.

## 13. Contact us

If you have questions, feedback, complaints, or requests about this policy, how the app processes data, or your personal information rights, you can contact us by email.

**Developer and data controller:** Eric Li (李浩坤)

**Contact email:** <eric.li.sdqd@gmail.com>

For your security, please leave out original identity documents, account credentials, and other unnecessary sensitive information in your first email. We usually respond within 15 business days of receiving a valid request.
