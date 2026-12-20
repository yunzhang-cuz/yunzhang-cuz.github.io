/* ============================================================
 * Embedded site data.
 * The page reads this file directly so that index.html works by
 * double-clicking it (file://) — no local server needed.
 * ============================================================ */
window.SITE_DATA = {
  "profile": {
      "name": "Yun Zhang",
      "nameZh": "张赟",
      "title": "Professor, Vice Dean",
      "affiliation": "School of Media Engineering, Communication University of Zhejiang",
      "summary": "His research interests include computer graphics, computer vision, image/video editing and stitching, and virtual reality.",
      "email": "zhangyun@cuz.edu.cn",
      "photo": "Imgs/zhangyun_cardiff.png",
      "actions": [
          {
              "label": "CV",
              "href": "CV/YunZhangCV.pdf",
              "primary": true
          },
          {
              "label": "Google Scholar",
              "href": "https://scholar.google.com/citations?hl=en&user=eE-hZmgAAAAJ"
          }
      ]
  },
  "bio": {
      "htmlContent": "Yun Zhang is a Professor and Vice Dean at the <a href=\"http://mtgc.cuz.edu.cn\">School of Media Engineering<\/a> of <a href=\"http://www.cuz.edu.cn/\">Communication University of Zhejiang<\/a>, Hangzhou, China. He received his Ph.D. in computer science and technology from <a href=\"http://www.zju.edu.cn\">Zhejiang University<\/a>, under the guidance of <a href=\"http://give.zju.edu.cn/portal/index.html\">Prof. Ruofeng Tong<\/a>, in 2013. During his PhD study, he visited the <a href=\"http://cg.cs.tsinghua.edu.cn\">Graphics and Geometric Computing Group of Tsinghua University<\/a> (2010–2012), supervised by <a href=\"http://cg.cs.tsinghua.edu.cn/prof_hu.htm\">Prof. Shi-Min Hu<\/a>. Before that, he received his B.S. and M.S. degrees in computer science from <a href=\"http://www.hdu.edu.cn\">Hangzhou Dianzi University<\/a> in 2006 and 2009, respectively. He visited the <a href=\"https://www.victoria.ac.nz/cmic\">Computational Media Innovation Centre (CMIC) of Victoria University of Wellington<\/a> from July to August 2019, working with <a href=\"https://ecs.victoria.ac.nz/Main/FanglueZhang\">Dr. Fang-Lue Zhang<\/a>, and the <a href=\"http://www.cs.cf.ac.uk/\">Visual Computing Group of Cardiff University<\/a> (February–August 2018 and December 2022–December 2023), supervised by <a href=\"http://users.cs.cf.ac.uk/Yukun.Lai/\">Prof. Yu-Kun Lai<\/a>."
  },
  "news": [
      {
          "date": "2026.07.05",
          "summary": "Gave an AI talk at Communication University of Zhejiang, Hangzhou (<a href=\"talk/0705cuz/0705浙传讲座.html\">link<\/a>)."
      },
      {
          "date": "2026",
          "summary": "Two papers published in <em>The Visual Computer<\/em> (CGI 2026) and <em>Computers &amp; Graphics<\/em>."
      },
      {
          "date": "2025",
          "summary": "One paper published in <em>IEEE TPAMI<\/em> (StabStitch++)."
      },
      {
          "date": "2024",
          "summary": "One paper published at ECCV 2024; one paper published in <em>Computational Visual Media<\/em> (RecStitchNet)."
      }
  ],
  "interests": {
      "summary": "Computer graphics, computer vision, machine learning, and virtual reality.",
      "items": [
          "Computer Graphics",
          "Computer Vision",
          "Image / Video Editing",
          "Image / Video Stitching",
          "360° Images & Videos",
          "Virtual Reality"
      ]
  },
  "publications": {
      "summary": "Selected publications on image/video stitching and editing, computer graphics, and virtual reality.",
      "items": [
          {
              "section": "recent",
              "year": 2026,
              "title": "Rectangling Stitched Images via Unsupervised Warping",
              "image": "teaser/CGI-2026-teaser.png",
              "venueShort": "TVC (CGI)",
              "venueFull": "The Visual Computer (Computer Graphics International), 42: 388",
              "authors": [
                  {
                      "name": "Yun Zhang",
                      "isMe": true
                  },
                  {
                      "name": "Yao Lu"
                  },
                  {
                      "name": "Jialing Yang"
                  },
                  {
                      "name": "Zhe Zhu"
                  },
                  {
                      "name": "Yu-Kun Lai"
                  },
                  {
                      "name": "Fang-Lue Zhang"
                  },
                  {
                      "name": "Xinyuan Zheng"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/CGI-2026.pdf"
                  }
              ]
          },
          {
              "section": "recent",
              "year": 2026,
              "title": "Revisiting Unsupervised Image Stitching via Efficient Boundary Rectification",
              "image": "teaser/CAG-2026-BRec.png",
              "venueShort": "CAG",
              "venueFull": "Computers & Graphics, 137: 104615",
              "authors": [
                  {
                      "name": "Yun Zhang",
                      "isMe": true
                  },
                  {
                      "name": "Jialing Yang"
                  },
                  {
                      "name": "Ruiyang Liang"
                  },
                  {
                      "name": "Yao Xu"
                  },
                  {
                      "name": "Lang Nie"
                  },
                  {
                      "name": "Jinyu Xu"
                  },
                  {
                      "name": "Fang-Lue Zhang"
                  },
                  {
                      "name": "Xinyuan Zheng"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/CAG-2026-BRec.pdf"
                  },
                  {
                      "type": "code",
                      "label": "Code",
                      "href": "https://github.com/Jialing25y/BRecStitch"
                  }
              ]
          },
          {
              "year": 2025,
              "title": "Neural implicit curve: A robust curve modeling approach on surface meshes",
              "image": "teaser/CAG-2025-teaser.png",
              "venueShort": "CAG",
              "venueFull": "Computers & Graphics, 132: 104351",
              "authors": [
                  {
                      "name": "Jingtong Wang"
                  },
                  {
                      "name": "Qi Zhang"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true
                  },
                  {
                      "name": "Yao Jin"
                  },
                  {
                      "name": "Huaxiong Zhang"
                  },
                  {
                      "name": "Lili He"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/CAG-2025.pdf"
                  }
              ]
          },
          {
              "year": 2025,
              "title": "Robust and Enhanced 360° Visual Tracking based on Dynamic Gnomonic Projection",
              "image": "teaser/NZJR-2025-teaser.png",
              "venueShort": "JRSNZ",
              "venueFull": "Journal of the Royal Society of New Zealand, 55(6): 2169–2197",
              "authors": [
                  {
                      "name": "Hao Peng"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true
                  },
                  {
                      "name": "Fang-Lue Zhang"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/TNZR-2025.pdf"
                  }
              ]
          },
          {
              "year": 2025,
              "title": "StabStitch++: Unsupervised Online Video Stitching with Spatiotemporal Bidirectional Warps",
              "image": "teaser/TPAMI-2024-teaser.gif",
              "venueShort": "TPAMI",
              "venueFull": "IEEE Transactions on Pattern Analysis and Machine Intelligence, 47(9): 7443–7456",
              "authors": [
                  {
                      "name": "Lang Nie"
                  },
                  {
                      "name": "Chunyu Lin"
                  },
                  {
                      "name": "Kang Liao"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true
                  },
                  {
                      "name": "Shuaicheng Liu"
                  },
                  {
                      "name": "Yao Zhao"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/PAMI-2025.pdf"
                  }
              ]
          },
          {
              "year": 2024,
              "title": "Eliminating Warping Shakes for Unsupervised Online Video Stitching",
              "image": "teaser/ECCV-2024-teaser.gif",
              "venueShort": "ECCV",
              "venueFull": "European Conference on Computer Vision (ECCV), 2024(4): 390–407",
              "authors": [
                  {
                      "name": "Lang Nie"
                  },
                  {
                      "name": "Chunyu Lin"
                  },
                  {
                      "name": "Kang Liao"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true
                  },
                  {
                      "name": "Shuaicheng Liu"
                  },
                  {
                      "name": "Rui Ai"
                  },
                  {
                      "name": "Yao Zhao"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/ECCV-2024.pdf"
                  },
                  {
                      "type": "paper",
                      "label": "Supplemental",
                      "href": "Paper-repo/ECCV2024/00608-supp.pdf"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/ECCV2024/ref.bib"
                  }
              ]
          },
          {
              "year": 2024,
              "title": "Stitching Videos From Unstructured Camera Arrays With Rectangular Boundaries",
              "image": "teaser/access-2024-teaser.png",
              "venueShort": "IEEE Access",
              "venueFull": "IEEE Access, 12: 21777–21786",
              "authors": [
                  {
                      "name": "Ruifang Pan"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true,
                      "corresponding": true
                  },
                  {
                      "name": "Lin Xu"
                  },
                  {
                      "name": "Aihong Qin"
                  },
                  {
                      "name": "Hui Du"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/access-2024.pdf"
                  }
              ]
          },
          {
              "year": 2024,
              "title": "RecStitchNet: Learning to Stitch Images with Rectangular Boundaries",
              "image": "teaser/CVM-2024-teaser.png",
              "venueShort": "CVMJ",
              "venueFull": "Computational Visual Media, 10(4): 687–703",
              "authors": [
                  {
                      "name": "Yun Zhang",
                      "isMe": true,
                      "corresponding": true
                  },
                  {
                      "name": "Yu-Kun Lai"
                  },
                  {
                      "name": "Lang Nie"
                  },
                  {
                      "name": "Fang-Lue Zhang"
                  },
                  {
                      "name": "Lin Xu"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/CVM-rect.pdf"
                  }
              ]
          },
          {
              "year": 2024,
              "title": "Symmetrization of Quasi-regular Patterns with k-Uniform Tilings of Regular Polygons",
              "image": "teaser/CVM-2023-teaser.png",
              "venueShort": "CVMJ",
              "venueFull": "Computational Visual Media, 10(3): 559–576",
              "authors": [
                  {
                      "name": "Zhengzheng Yin"
                  },
                  {
                      "name": "Zhijian Fang"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true
                  },
                  {
                      "name": "Huaxiong Zhang"
                  },
                  {
                      "name": "Lili He"
                  },
                  {
                      "name": "Yao Jin"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/CVM-tilings.pdf"
                  }
              ]
          },
          {
              "year": 2023,
              "title": "Domain-Specific Modeling and Semantic Alignment for Image-Based 3D Model Retrieval",
              "image": "teaser/CAG-2023-teaser.png",
              "venueShort": "CAG",
              "venueFull": "Computers & Graphics, 115: 25–34",
              "authors": [
                  {
                      "name": "Dan Song"
                  },
                  {
                      "name": "Xue-Jing Jiang"
                  },
                  {
                      "name": "Yue Zhang"
                  },
                  {
                      "name": "Fang-Lue Zhang"
                  },
                  {
                      "name": "Yao Jin"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true,
                      "corresponding": true
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/CAG-2023.pdf"
                  }
              ]
          },
          {
              "year": 2023,
              "title": "A variational approach for feature-aware B-spline curve design on surface meshes",
              "image": "teaser/CGI-2023-teaser.png",
              "venueShort": "TVC (CGI)",
              "venueFull": "The Visual Computer (Computer Graphics International), 39: 3767–3781",
              "authors": [
                  {
                      "name": "Rongyan Xu"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true
                  },
                  {
                      "name": "Fang-Lue Zhang"
                  },
                  {
                      "name": "Zhe Zhu"
                  },
                  {
                      "name": "Yao Jin"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/CGI-2023.pdf"
                  }
              ]
          },
          {
              "year": 2023,
              "title": "全景图像视频的场景分析与内容处理方法综述",
              "image": "teaser/JG-2023-teaser.png",
              "venueShort": "图学学报",
              "venueFull": "图学学报 (Journal of Graphics), 44(4): 640–657",
              "authors": [
                  {
                      "name": "Hongxia Xie"
                  },
                  {
                      "name": "Yu-Ning Hu"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true,
                      "corresponding": true
                  },
                  {
                      "name": "Yaqi Wang"
                  },
                  {
                      "name": "Hui Du"
                  },
                  {
                      "name": "Aihong Qin"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/JG2023.pdf"
                  }
              ]
          },
          {
              "year": 2023,
              "title": "A Survey on 360-degree Images and Videos in Mixed Reality: Algorithms and Applications",
              "image": "teaser/JCST-2023-teaser.png",
              "venueShort": "JCST",
              "venueFull": "Journal of Computer Science and Technology, 38(3): 473–491",
              "authors": [
                  {
                      "name": "Fang-Lue Zhang"
                  },
                  {
                      "name": "Junhong Zhao"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true
                  },
                  {
                      "name": "Stefanie Zollmann"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/JCST2023-360survey.pdf"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/JCST2023/ref.bib"
                  }
              ]
          },
          {
              "year": 2023,
              "title": "Sphere Face Model: A 3D Morphable Model with Hypersphere Manifold Latent Space using Joint 2D/3D Training",
              "image": "teaser/CVM-2022-teaser.png",
              "venueShort": "CVMJ",
              "venueFull": "Computational Visual Media, 9(2): 279–296",
              "authors": [
                  {
                      "name": "Diqiong Jiang"
                  },
                  {
                      "name": "Yiwei Jin"
                  },
                  {
                      "name": "Fang-Lue Zhang"
                  },
                  {
                      "name": "Zhe Zhu"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true
                  },
                  {
                      "name": "Ruofeng Tong"
                  },
                  {
                      "name": "Min Tang"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/CVM-face.pdf"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/CVMJ2022-face/ref.bib"
                  }
              ]
          },
          {
              "year": 2022,
              "title": "Fast Edit Propagation for 360 Degree Panoramas using Function Interpolation",
              "image": "teaser/access-2022-teaser.png",
              "venueShort": "IEEE Access",
              "venueFull": "IEEE Access, 10: 43882–43894",
              "authors": [
                  {
                      "name": "Yun Zhang",
                      "isMe": true,
                      "corresponding": true
                  },
                  {
                      "name": "Fang-Lue Zhang"
                  },
                  {
                      "name": "Zhe Zhu"
                  },
                  {
                      "name": "Lidong Wang"
                  },
                  {
                      "name": "Yao Jin"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/access-2022.pdf"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/access2022/ref.bib"
                  }
              ]
          },
          {
              "year": 2022,
              "title": "3D Corrective Nose Reconstruction from a Single Image",
              "image": "teaser/CVM-2021-teaser.png",
              "venueShort": "CVMJ",
              "venueFull": "Computational Visual Media, 8(2): 225–237",
              "authors": [
                  {
                      "name": "Yanlong Tang"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true,
                      "corresponding": true
                  },
                  {
                      "name": "Xiaoguang Han"
                  },
                  {
                      "name": "Fang-Lue Zhang"
                  },
                  {
                      "name": "Yu-Kun Lai"
                  },
                  {
                      "name": "Ruo-Feng Tong"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/CVM-nose.pdf"
                  },
                  {
                      "type": "poster",
                      "label": "Poster",
                      "href": "Paper-repo/CVMJ-nose-2021/CVM2021poster_NoseCorrect.ppt"
                  }
              ]
          },
          {
              "year": 2021,
              "title": "Content-Preserving Image Stitching with Piecewise Rectangular Boundary Constraints",
              "image": "teaser/TVCG-2021-teaser.png",
              "venueShort": "TVCG",
              "venueFull": "IEEE Transactions on Visualization and Computer Graphics, 27(7): 3198–3212",
              "authors": [
                  {
                      "name": "Yun Zhang",
                      "isMe": true,
                      "corresponding": true
                  },
                  {
                      "name": "Yu-Kun Lai"
                  },
                  {
                      "name": "Fang-Lue Zhang"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/TVCG-2021.pdf"
                  },
                  {
                      "type": "demo",
                      "label": "Video",
                      "href": "Paper-repo/rectanglingTVCG/demo.mp4"
                  },
                  {
                      "type": "paper",
                      "label": "Supplemental",
                      "href": "Paper-repo/rectanglingTVCG/supplemental-s.pdf"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/rectanglingTVCG/ref.bib"
                  }
              ]
          },
          {
              "year": 2021,
              "title": "Efficient Propagation of Sparse Edits on 360 Panoramas",
              "image": "teaser/CAG-2021-teaser.png",
              "venueShort": "CAG",
              "venueFull": "Computers & Graphics, 96: 61–70",
              "authors": [
                  {
                      "name": "Yun Zhang",
                      "isMe": true,
                      "corresponding": true
                  },
                  {
                      "name": "Fang-Lue Zhang"
                  },
                  {
                      "name": "Yu-Kun Lai"
                  },
                  {
                      "name": "Zhe Zhu"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/CAG-2021.pdf"
                  },
                  {
                      "type": "demo",
                      "label": "Video",
                      "href": "Paper-repo/CAG2021/videoDemo.mp4"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/CAG2021/ref.bib"
                  }
              ]
          },
          {
              "year": 2019,
              "title": "Stereoscopic Image Stitching with Rectangular Boundaries",
              "image": "teaser/CGI-2019-teaser.png",
              "venueShort": "TVC (CGI)",
              "venueFull": "The Visual Computer, 35(6–8): 823–835 (CGI 2019, Calgary, Canada)",
              "authors": [
                  {
                      "name": "Yun Zhang",
                      "isMe": true,
                      "corresponding": true
                  },
                  {
                      "name": "Yu-Kun Lai"
                  },
                  {
                      "name": "Fang-Lue Zhang"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/CGI-2019.pdf"
                  },
                  {
                      "type": "paper",
                      "label": "Supplemental",
                      "href": "Paper-repo/CGI2019/supplemental.pdf"
                  },
                  {
                      "type": "slides",
                      "label": "Slides",
                      "href": "Paper-repo/CGI2019/CGI135_slides.pptx"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/CGI2019/ref.bib"
                  }
              ]
          },
          {
              "year": 2019,
              "title": "Factor Graph Model Based User Profile Matching Across Social Networks",
              "image": "teaser/access-2019-teaser.png",
              "venueShort": "IEEE Access",
              "venueFull": "IEEE Access, 7: 152429–152442",
              "authors": [
                  {
                      "name": "Lidong Wang"
                  },
                  {
                      "name": "Keyong Hu"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true
                  },
                  {
                      "name": "Shihua Cao"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/access-2019.pdf"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/IEEEAccess19/ref.bib"
                  }
              ]
          },
          {
              "year": 2019,
              "title": "Efficient Binocular Stereo Matching Based on SAD and Improved CENSUS Transformation",
              "image": "teaser/ICMC-2019-teaser.png",
              "venueShort": "ICMLC",
              "venueFull": "International Conference on Machine Learning and Cybernetics (ICMLC), Kobe, Japan, 7–10 July 2019",
              "authors": [
                  {
                      "name": "Yun Zhang",
                      "isMe": true,
                      "corresponding": true
                  },
                  {
                      "name": "Wenxiang Chen"
                  },
                  {
                      "name": "Han Liu"
                  },
                  {
                      "name": "Jinhua Liu"
                  },
                  {
                      "name": "Hui Du"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/ICMLC-2019.pdf"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/ICMLC2019/ref.bib"
                  }
              ]
          },
          {
              "year": 2018,
              "title": "Data-driven 3D Human Body Customization with a Mobile Device",
              "image": "teaser/access-2018-teaser.png",
              "venueShort": "IEEE Access",
              "venueFull": "IEEE Access, 6: 27939–27948",
              "authors": [
                  {
                      "name": "Dan Song"
                  },
                  {
                      "name": "Ruofeng Tong"
                  },
                  {
                      "name": "Jiang Du"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true
                  },
                  {
                      "name": "Yao Jin"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/access-2018.pdf"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/IEEEAccess18/ref.bib"
                  }
              ]
          },
          {
              "year": 2017,
              "title": "Localized quasi-(bi)harmonic field and its applications",
              "image": "teaser/JSME-2017-teaser.png",
              "venueShort": "JAMDSM",
              "venueFull": "Journal of Advanced Mechanical Design, Systems, and Manufacturing, 11(4): 1–8",
              "authors": [
                  {
                      "name": "Yao Jin"
                  },
                  {
                      "name": "Tongtong Wang"
                  },
                  {
                      "name": "Huaxiong Zhang"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true
                  },
                  {
                      "name": "Jieyi Zhao"
                  },
                  {
                      "name": "Ruofeng Tong"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/JSME-2017.pdf"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/JSME/ref.bib"
                  }
              ]
          },
          {
              "year": 2017,
              "title": "Robust Region Duplication Detection on Log-Polar Domain Using Band Limitation",
              "image": "teaser/AJSE-2017-teaser.png",
              "venueShort": "AJSE",
              "venueFull": "Arabian Journal for Science and Engineering, 42: 559–565",
              "authors": [
                  {
                      "name": "Yue Yuan"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true
                  },
                  {
                      "name": "Shuang Chen"
                  },
                  {
                      "name": "Hong Wang"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/AJSE-2017.pdf"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/AJSE2017/ref.bib"
                  }
              ]
          },
          {
              "year": 2016,
              "title": "Depth Incorporating With Color Improves Salient Object Detection",
              "image": "teaser/TVC-2016-teaser.png",
              "venueShort": "TVC",
              "venueFull": "The Visual Computer, 32(1): 111–121",
              "authors": [
                  {
                      "name": "Yan-Long Tang"
                  },
                  {
                      "name": "Ruofeng Tong"
                  },
                  {
                      "name": "Min Tang"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/TVC-saliency.pdf"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/stereoSaliency/ref.bib"
                  }
              ]
          },
          {
              "year": 2015,
              "title": "Efficient Video Cutout by Paint Selection",
              "image": "teaser/CVM-2015-teaser.png",
              "venueShort": "JCST",
              "venueFull": "Journal of Computer Science and Technology, 30(3): 467–477",
              "authors": [
                  {
                      "name": "Yun Zhang",
                      "isMe": true,
                      "corresponding": true
                  },
                  {
                      "name": "Yan-Long Tang"
                  },
                  {
                      "name": "Ke-Li Cheng"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/CVM-cutout.pdf"
                  },
                  {
                      "type": "demo",
                      "label": "Video",
                      "href": "Paper-repo/efficientVideoCutout/demo.avi"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/efficientVideoCutout/ref.bib"
                  }
              ]
          },
          {
              "year": 2014,
              "title": "Image copy-and-paste with optimized gradient",
              "image": "teaser/CVM-2014-teaser.png",
              "venueShort": "TVC",
              "venueFull": "The Visual Computer, 30(10): 1169–1178",
              "authors": [
                  {
                      "name": "Yun Zhang",
                      "isMe": true,
                      "corresponding": true
                  },
                  {
                      "name": "Jian Ling"
                  },
                  {
                      "name": "Xiaohong Zhang"
                  },
                  {
                      "name": "Hao Xie"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/CVM-copy2paste.pdf"
                  },
                  {
                      "type": "demo",
                      "label": "Video",
                      "href": "Paper-repo/copy2paste/demo.avi"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/copy2paste/ref.bib"
                  }
              ]
          },
          {
              "year": 2013,
              "title": "StereoPasting: Interactive Composition in Stereoscopic Images",
              "image": "teaser/TVCG-2013-teaser.png",
              "venueShort": "TVCG",
              "venueFull": "IEEE Transactions on Visualization and Computer Graphics, 19(8): 1375–1385",
              "authors": [
                  {
                      "name": "Ruofeng Tong"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true
                  },
                  {
                      "name": "Keli Cheng"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/TVCGStereoPasting.pdf"
                  },
                  {
                      "type": "demo",
                      "label": "Video",
                      "href": "Paper-repo/StereoPasting/demo.avi"
                  },
                  {
                      "type": "paper",
                      "label": "Supplemental",
                      "href": "Paper-repo/StereoPasting/supplemental.pdf"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/StereoPasting/ref.bib"
                  }
              ]
          },
          {
              "year": 2011,
              "title": "Video Brush: A Novel Interface for Efficient Video Cutout",
              "image": "teaser/PG-2011-teaser.png",
              "venueShort": "CGF (PG)",
              "venueFull": "Computer Graphics Forum (Pacific Graphics), 30(7): 2049–2057",
              "authors": [
                  {
                      "name": "Ruo-Feng Tong"
                  },
                  {
                      "name": "Yun Zhang",
                      "isMe": true,
                      "corresponding": true
                  },
                  {
                      "name": "Meng Ding"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/PG-2011.pdf"
                  },
                  {
                      "type": "demo",
                      "label": "Video",
                      "href": "Paper-repo/PG2011/demo.avi"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/PG2011/ref.bib"
                  }
              ]
          },
          {
              "year": 2011,
              "title": "Environment-Sensitive cloning in images",
              "image": "teaser/CGI-2011-teaser.png",
              "venueShort": "TVC (CGI)",
              "venueFull": "The Visual Computer, 27(6–8): 739–748",
              "authors": [
                  {
                      "name": "Yun Zhang",
                      "isMe": true
                  },
                  {
                      "name": "Ruo-Feng Tong"
                  }
              ],
              "links": [
                  {
                      "type": "paper",
                      "label": "PDF",
                      "href": "paper/CGI-2011.pdf"
                  },
                  {
                      "type": "demo",
                      "label": "Video",
                      "href": "Paper-repo/CGI2011/demo.avi"
                  },
                  {
                      "type": "slides",
                      "label": "Slides",
                      "href": "Paper-repo/CGI2011/zhy_CGI11_n.pptx"
                  },
                  {
                      "type": "bib",
                      "label": "BibTeX",
                      "href": "Paper-repo/CGI2011/ref.bib"
                  }
              ]
          }
      ]
  },
  "education": [
      {
          "htmlContent": "<p>2009/09–2013/03: <a href=\"http://www.zju.edu.cn\">Zhejiang University<\/a>, Ph.D. in Computer Science and Technology<\/p>"
      },
      {
          "htmlContent": "<p>2006/09–2009/01: <a href=\"http://www.hdu.edu.cn\">Hangzhou Dianzi University<\/a>, M.S. in Computer Science<\/p>"
      },
      {
          "htmlContent": "<p>2002/01–2006/06: <a href=\"http://www.hdu.edu.cn\">Hangzhou Dianzi University<\/a>, B.S. in Computer Science<\/p>"
      }
  ],
  "working": [
      {
          "htmlContent": "<p>2022/12–present: <a href=\"http://www.cuz.edu.cn/\">Communication University of Zhejiang<\/a>, Professor, Vice Dean<\/p>"
      },
      {
          "htmlContent": "<p>2020/12–2022/12: <a href=\"http://www.cuz.edu.cn/\">Communication University of Zhejiang<\/a>, Associate Professor<\/p>"
      },
      {
          "htmlContent": "<p>2015/12–2020/12: <a href=\"http://www.cuz.edu.cn/\">Communication University of Zhejiang<\/a>, Associate Researcher<\/p>"
      },
      {
          "htmlContent": "<p>2013/05–2015/12: <a href=\"http://www.cuz.edu.cn/\">Communication University of Zhejiang<\/a>, Assistant Researcher<\/p>"
      }
  ],
  "visiting": [
      {
          "htmlContent": "<p>2018/02–2018/08, 2022/12–2023/12: Academic Scholar, <a href=\"http://www.cs.cf.ac.uk/\">Visual Computing Group, Cardiff University<\/a>, supervised by <a href=\"http://users.cs.cf.ac.uk/Yukun.Lai/\">Prof. Yu-Kun Lai<\/a><\/p>"
      },
      {
          "htmlContent": "<p>2019/07–2019/08: Academic Scholar, <a href=\"https://www.victoria.ac.nz/cmic\">CMIC, Victoria University of Wellington<\/a>, with <a href=\"https://ecs.victoria.ac.nz/Main/FanglueZhang\">Dr. Fang-Lue Zhang<\/a><\/p>"
      },
      {
          "htmlContent": "<p>2010/08–2012/08: Visiting Student, <a href=\"https://cs.tsinghua.edu.cn\">Tsinghua University<\/a>, supervised by <a href=\"http://cg.cs.tsinghua.edu.cn/prof_hu.htm\">Prof. Shi-Min Hu<\/a><\/p>"
      }
  ],
  "talks": [
      {
          "htmlContent": "<p>AI Talk at Communication University of Zhejiang, July 5, 2026, Hangzhou. <a href=\"talk/0705cuz/0705浙传讲座.html\">[Link]<\/a><\/p>"
      },
      {
          "htmlContent": "<p>CMIC, Victoria University of Wellington, July 2019, Wellington, New Zealand. <a href=\"Paper-repo/talks/talk-July_VUW.pptx\">[Slides]<\/a><\/p>"
      },
      {
          "htmlContent": "<p>International Conference on Computational Visual Media (CVM) 2015, Beijing, China.<\/p>"
      },
      {
          "htmlContent": "<p>International Conference on Computational Visual Media (CVM) 2013, Hangzhou, China.<\/p>"
      },
      {
          "htmlContent": "<p>Pacific Graphics (PG) 2011, Kaohsiung, Taiwan.<\/p>"
      },
      {
          "htmlContent": "<p>Computer Graphics International (CGI) 2011, Ottawa, Canada.<\/p>"
      }
  ],
  "activities": [
      {
          "htmlContent": "<strong>Program Committee Member<\/strong>: Pacific Graphics 2020/2021/2022/2024/2025, CVM 2022–2025, CAD&amp;CG 2021/2023/2024, CGI 2023, CASA 2024, ChinaGraph 2022/2024"
      },
      {
          "htmlContent": "<strong>Reviewer of International Conferences<\/strong>: Pacific Graphics, EuroGraphics, Computational Visual Media (CVM), Yau Award 2018–now"
      },
      {
          "htmlContent": "<strong>Reviewer of International Journals<\/strong>: IEEE Transactions on Visualization and Computer Graphics, The Visual Computer, Granular Computing, Journal of Computer Science and Technology, Multimedia Tools and Applications, Frontiers of Computer Science, Computational Visual Media Journal"
      }
  ],
  "collaborators": [
      {
          "htmlContent": "<a href=\"http://users.cs.cf.ac.uk/Yukun.Lai/\">Yu-Kun Lai<\/a>, Cardiff University"
      },
      {
          "htmlContent": "<a href=\"https://ecs.victoria.ac.nz/Main/FanglueZhang\">Fang-Lue Zhang<\/a>, Victoria University of Wellington"
      },
      {
          "htmlContent": "<a href=\"http://give.zju.edu.cn/portal/index.html\">Ruo-Feng Tong<\/a>, Zhejiang University"
      },
      {
          "htmlContent": "Ke-Li Cheng"
      },
      {
          "htmlContent": "Yanlong Tang"
      },
      {
          "htmlContent": "Ming Ding"
      },
      {
          "htmlContent": "Hao Xie"
      }
  ]
};
