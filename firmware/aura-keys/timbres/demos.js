/* AURA Keys: one player for the 64 sound demos, each with its waveform and an oscilloscope. A new one stops the
   one before; a tap on the wave seeks. The scope draws the decoded file at the time being played: the audio path is untouched */
(function(){
  var W=['c8dcdbdfe6dc459ce5d6f9edfbfacefbf6f7fae50f0fd8e6c161f8f0fed6c6d1cfe1dc8f66e2e2f1edfffc22d2d4d9d4dbd5c80f0f0f0f0f',
    'ace5e3e9e9f0f2f0f4f4f9fbfffdf2e7dee2bfdeebe9ebe7e9eeece9ebecdee0dee5fbfdfde7f9f0eceef2ecdaf9eeab1c100f0f0f0f0f0f',
    'cdc4988d8e8e8c8a8a909393979694948e8c62ecb9a39b9a989a9a98d2b18a83868a898a89b7f6a0938d8e8ebeffab59110f0f0f0f0f0f0f',
    'afcde2d0c4c9cee5d2b98e9aaf9ba49794cbacdcd0e3f7c9d3d7d9e3c6c8b9bccdbfc9daf7f4d5c1cbdad2c3d2e3ffe9480f0f0f0f0f0f0f',
    'a9bcbcc1b17df7dee3e5e7d9e5ebdae0d7e0dcbc68f0dedadaded3d3d9e5cedae5e7b75bdceefff0ebe0c8ebe0dcdcd2c4c48820100f0f0f',
    'a4ac7b4e3920dcb9e7b45ac8c49068c1b97b4f3f1ecbace28d83cbff9e64d0c3795a321d221414121110100f0f0f0f0f0f0f0f0f0f0f0f0f',
    'caaca7a8a9a732aba8e8c7ffdddce4e4dde2e1d30f0ff2caa9b0e6fff9efb3adafafa96a9caadacaeedddb0fbfada7aaa9a7a00f0f0f0f0f',
    '8989f4e0a9e9afbfbae7aea1da919798d0b49ed0e29bc8cddad0ffa378a7e9d3da96cdc6b99ee2abd7aba3bac8a082a3972e14100f0f0f0f',
    'b2c4c8cd8d10f2d9fbf9f9a4e5e3d9d9d2dedc9010e5d3d9dede93d9c6cdc9e2e3da8d10f0f7f6e3e7ebc9d2bed9e7f7f7ff360f0f0f0f0f',
    'a7ab62a6e574e0bfabdade8e17d9b7b16a9effba14ceeba0bad3d29eb7b9b450a6c16fd7a9acecb7bc89be88af746c7b888d34100f0f0f0f',
    'bec466d0d298d9a9ace0e59714dcb1cba3b1da9e17ffd0a6bebebeafcbcdcd78ebf094f6b6aedc9ebc9dcea7c6bfc3b9b9b959100f0f0f0f',
    'bee337c9c96af7acb9e5e0830fe2b2ecac9be0860ff9fba6e9d7b997c3aed724c6c978f9a9acf294d7a6e2a1fff0e5e0e5c80f0f0f0f0f0f',
    '96a38db68d21e7d0ffd5b4a3e3d0baafa690a18224a798b4938394ac9dafa1b290ab8c26c6bcebbff9d7d5c8debcaeafaea95a160f0f0f0f',
    '8ecdc1c3f2ebbcd3dcd2c9c4ffd2bcaedee7d2c3bceee2d7cdc4e7c4aed0cdb9ced7b6c8dab6bce0f6c9babee0e0d0c1aed3a932100f0f0f',
    'a0b49db9b6afc9cb9de7e0c18adcaf88ffcea7c9d0dea9e0dec9f0dac4afaca482b2a957b19e9d6a91a168aba18c9d4651483b120f0f0f0f',
    'b99a13c3d596ee5db4f2ff5c0fe5c1dc8eb6e55d0ff6f078f9c4908d62be700fc1d598f97fb9d975b161c9aca9b1bed2ceb10f0f0f0f0f0f',
    '9ab7b4b7660faf7fffcebe76cdbab6c6aeacb46b10d098b7897a747b897e888c9db67110bcb9e2d5c4c8b2b6a9aca6a7a0971f0f0f0f0f0f',
    'ab9bbfbf490fe7a9ff8598a6bab9b6c9987ad36c0fd076d5bc97918cb2b7b48985da6f0fd3acd597f7bea6deb685acc39b700f0f0f0f0f0f',
    'e2d0d3c8e0ceebb9cbc3dee0d0b2dcffdcc18cc9d5d7d5c4afc4cbaccbd5dadcc3cbf0e7f2f2d5c9ae9bbee0e7d7d3730f0f0f0f0f0f0f0f',
    'ab1ab5e11038ecf10f51aa57cccdbb559568cbca0fa4ffbf0fa69ba680a1d1ab76a5e4670fd3ee350fad0fc3c30f24c6dccf950f0f0f0f0f',
    'bea181b9ba9edac4d0d9d5a04bdababcabb4c6ab2be0dec6ffe9e0ced0dac897d9f7a9e9b7d0c8b4d0badcceb7abb1aba39e7823100f0f0f',
    'c8f9ffe5e3b6bc9b978d90a6aedcfdd2d3baa9a1978e8c9baba3cef7a48cb7e9a98ee9c994a9f0da9794bae3d5a69094b6e97b100f0f0f0f',
    '205ca0b9d3dae8dfe7e9d2e3dddfe3ffe8f0e8edd9d0dce5ede8ebdfd7dbd9d7dbe6e4e2ded9d8d6c8bab9c7e1e3dcd8e0d3f4d9d3be8c2a',
    'b6bcecb7c1decbc6baffc1c39bc1b1a3e7bab1f0bfacbcd3bac9e0b9b4e5c6babfd2bfb4eeaeabd5b4bac1dcbfd3d0d7e0e0960f0f0f0f0f',
    'bededad0b7b7a1acc4cb9ecee9dedcbfbed3eccdc9b1cdbcb7cebfbcaed2a3789bbaabebf6beb1b2acced798b7d7ebc9c3d2ffc35e130f0f',
    'b4c3bcb4a9acbab9c4c9c8cbbfb7b18c88bec6ced3d5d7c991b1aea7a09ba09e7dafaeb4c1babcc1a3f9daffd5cbc4c1b9a7a42b100f0f0f',
    'b4beacffc6c9b7a1dab4d9c9a490bedccbc3dcc3c3d5ceb49ec4d0e3b9d0ecd5b6a1cedcdecdd0bfa6b1bec1d9e5aea6d0d564140f0f0f0f',
    'c7dbdcd8d78f4c276ed6f2f7fff7a3562ebfe9e7e7eae3e4b461327cd7dae0dcca723c1fc0f1eee5e1bad7e1dbe1d7dedfdce2a95d32190f',
    'ead1cac8c8c969d1daf7d9ffd6cfdbf1d2cecdc94b0ffad5b99df0f3e8fadacac8cacb9897eaefe3f9decf62fad1c9c8c9cac6490f0f0f0f',
    'fcdedddddddd61d4e1ffddffdbd9e1ecdad9d9d33b0ff9dcc397ebf6e0fbe2dddddddca097effbe3fbded954fbdeddddddddd73f0f0f0f0f',
    'e6faeae4f7f85cb2eff9ffebf4f7dceef6f8ebec420febf0dd7bfdf3f2e7f5f8f3eef2b07ff8f3f0f6f1f05ef8ebf6f3f6eeec450f0f0f0f',
    'ecfafbfbfaf971c0fafaf4f7f4f3e3f6f3f3f4ee480fedf6de7cf7f6f1f4fafcfbf8f7b87dfffaf7f3f5f462f2fafbfbf9f8f34f0f0f0f0f',
    'f2f251ffec85f9c814abfcfef9f8faf8fa5af7f86bfbda1f96fbf7bfc0f8f9fa79e8fc5ffce62b79fefefaf9a7c0fbfafaf9e2240f0f0f0f',
    'fae6b99577370f0f88fff8f1c698380f0fcfe8bf9979604b1e0f0f85fed6ae8b65210f0fcde4fcdea6b6fbd1a684695544362a190f0f0f0f',
    'ebfaf9fafaf961bdfaf4eeeae7e5d2ebe7e7e7de320fe8eed36fece2dfebfafafaf9f7ad73fff4f3e7eae64ef2fafafafaf8f03a0f0f0f0f',
    'f2f64bfeed7ffeca0fa9fdfefff7fef7fe50f6fb63ffdd1593fef7bdbffef7ff73e6fe57feeb2078fffefefea5befefefeffe3190f0f0f0f',
    'effafdf9f3e9e4f0faf6fcfbe8e5eff6fafbf8e3dee6ffe8e5e5f9fef9f8e5dbf4fdfafef7e5e3f0f5fff8f3e0d8fffaf8f5e5190f0f0f0f',
    'effbeffcecfef7f2faeffcecfef8f3faedfeecfff6d7edfef7f2fbeffcebfff7f3f9efceedfdf1f8faf0fbecfef1f8f8f0fbe40f0f0f0f0f',
    'f3f045feec7dfcc30fa9fdfffaf5f9f7f94df7f95ffed51493fdf3bdbff9f6fa6fe7fd56fce31f75fffffdf49cbffbf3efecd2170f0f0f0f',
    'b2b94bc3f581f4cc1298ded5ced2d5c3bc47baff67f6dc1d7ccdcdabade2cabe5da9fd6af4e72c6ae4d7cec98f92bebababfae1a0f0f0f0f',
    'f6fcfdfdfdfd5bc4fdfafbfbfbfbe5fdfbfbfbf02b0ff5fcd981fdf9fbf9fdfdfcfdfdab82fffbfcf9fbfa4cf8fdfdfdfcfdf42e0f0f0f0f',
    'd9e3dcdee3d780b0e3e3eff0f8efeaf4f0f7eff45d0fe8f0d68bf9f0ffeadbe3d7e2d8b57fdfe2eff0f0f77bdadedde3d7e2d4680f0f0f0f',
    'eeed50fbf183fdcb14aafcfdf7f6f7f5f35af3fd69ffdc1f92f9f3c0bffaf4f677e4ff63fee92c78fefdf9f4a3bdf5f3f3f2db220f0f0f0f',
    'c9d248dbec81f4cc199af2ebe6ebede7e067e3fe76ffe6298bf4efc6bef8e7e177c6f670f0e63771eee9e3dda2a0d3d5d3d2c5260f0f0f0f',
    'c4d3cdced2c767a2d6d9e3e5eeeae4f8f6fcfcf9400ff2ffe179fcf5f1decacdcacdd89c73e3e9f3f4faf566e6eee8eaeaebe73b0f0f0f0f',
    'f1f8fbf2fbf964c1f8fbf3fff3f7e5fbf7f2fbe9400ff4f4d98af6f6faf6fef7f5fcf0b489f9fafef8f5fb55f5f8f6f8f6fdec440f0f0f0f',
    'c1ca3fd3ee7ef4ca13a2e7e4e3e4eadbd955d4ff6dfbdf1e82e2e3b5b7eed9da6bc2fd6df9ea2d67eadfdcd799a4dedddee1ce200f0f0f0f',
    'e75fe6fe3d1afaed2d78d57ff1ebcf80cd9cedcc0fa5efc00fb7a3b19ac2e1e492d3f4800fe2f5690fea51ffee236fe9dcd2a80f0f0f0f0f',
    'bb49bce9332ac8d8204fa869ded5b592997ae2c30fadf2a40fa38da8789bb8af59a0dc750fd5ff610fb848ccc31b5dacb6c28c0f0f0f0f0f',
    'e863eef14e38e9ed3b4fe97affe4c284d399f5c8149beab90fb0a2b090c0dbed93daf0830fd4f3670fef5ef8e43549f1f7f1c8170f0f0f0f',
    'c6d051d7fa8df4d1239eded9e8dcd5d1c86acaff83f5e03185e1e1b2b3dfd0cd7db8fb8cf4e64a6ee2dbdfe6a8a1cbd0c8d3bc3a0f0f0f0f',
    'd762cfe34727e8f54353d063dfcfbc68ac7ad5ca12b1ffb90f9f9aa38dabcfc682aee27d0fcde8640fc64dd5d7333be0dcdab3130f0f0f0f',
    'ccaedcb0e19ed863d1b1c6d69df3a5bceda7a5e0380ff6d8a6b6eddbaf5a8296add5fff6ac96600fc5b8a8ece3a1a3e6e69f98380f0f0f0f',
    'e9b3aaef8edc9754c092e1e27bd2d390b4f9d47d410fb88cc1f4e5c0b9587d979189897f9bcc941bccfdac82bde9ffcf899de4560f0f0f0f',
    'd1d4b5d7eff8e87ab8f7ffead2c1d7e3e3e4dfc9370fd2d8dee1e8e9e68db4e6e2e4dcd5c8c27b0fa6eaf2f9f4f7f5ecdec1ba450f0f0f0f',
    'cadaf2f2f9f2e9dbdce7ecf9ede4dacfddeef2fff7f3e3deebf7f9f7f0e5d7e4ebf7fdf3f6edd8f3f6fffbf0eeee6d0f0f0f0f0f0f0f0f0f',
    'c4ecafabe48cbaebe9b77dc0f4be7f9ed2eaa2caee8da8daffc28787b0bdc4c6c3c2bfb5b0bcc1c0bed2f2fdd4a75c21130f0f0f0f0f0f0f',
    'd3e2fefef7fbede5e1f2fafbeaece3d9ebf1f5fffdf6ebe6f9fefbefede9dcebf3f5f3f1fff8e4fefefef0f6ecf5600f0f0f0f0f0f0f0f0f',
    'cabf43c0ff7fe9ba1579a2a4aaa5a4e0ee57eea048968c1573b8a57782a5b1b95eb2ff6ed9b72359a7bcd4d291bcf3e9e8e5ca210f0f0f0f',
    'cbc9bca8aea5549ee0f6ffded3c2b9b7b9cdd4e3420fccc6b15bcac6c3c2b8bfbdb7c0855fc6d4eceaebe45ed3cec1c5bebfbd340f0f0f0f',
    'eeed5bfbef81fec610abfcfff7f6f4f8f250f4fe68ffd91a92faf4bdbffaf3f575e8fd61ffe7267ffbfefaf39fbdf2efefefd41c0f0f0f0f',
    'e6c49b7e69500f50ffc69d816d480f7abf947661522b0fbbd578e5a8a1b35995896b56473d352a0fb8f6c19b806d5f554e49360f0f0f0f0f',
    'ff390f0f0f0f0f83dd250f0f0f0f0fc7991b0f0f0f0f0ff06764ed2ae7650fdb440f0f0f0f0f0f0fda72110f0f0f0f0f0f0f0f0f0f0f0f0f',
    'c9dab4967f610f0ff5dab59781540f2ad3b1927b69350f8be97bd4bd74ce667ba88972605349380f91ffd1ad927e6f635a533c0f0f0f0f0f'];                                                  /* 56 levels a demo, two hex digits each */
  var S=['3f02000209162b4a75a9d5f2fffffbf4e8d9c7b5a69d979089807870685e4f3a24110500010611233e6597c8eafcfffdf7ecdecdbbaba098928b827a726b6154422c17090100040d1c335686b8e1f8fffef9f0e4d3c1b0a39b948d857d746d655949341e0d03000209162a4974a8d5f2fffffcf4e8d9c8b6a79d968f887f776f675d4f5a',
    '84b7dbf0fcfefefefdfbf7f1e9dcc8a980573c302e35404f617384929b9a8a6e4c2e180c060404070d1a335e94c3e3f4fefefefefdfaf6efe5d7c09f744e383031394656687989969d97826341251309050304070f1f3d6da3cee9f8fefefefdfcf9f4ece1d1b89368473530343e4c5d6e7f8e9a9c927958371e0f07030304081226497d',
    '809db9d1e6f5fbf7ebd8bfa181603f220d02020a182d466382a2bfd4deded5c5b19980654c3425212839516d89a5bfd6e9f4f7f1e3ceb4977757381e0c0507122237516d8caac4d5dcd9cebda891785e453125242e415a7692acc4d9eaf3f3eadac5aa8d6e4f321a0c080d192b415a7794b1c8d6d9d3c7b5a0887057402e2629354a637e',
    '9ec5d6dfe5e9ebeceae6d9bb9267350f01030812213c6899bbccd5dbdedfdac799664e42321907040714326daacad9e2e7eaececebe5d5b3875b2a0901030a15254374a5c1cfd7dcdfdfd8bf8c5e4b3f2d12030308183d7db5cfdde4e9ecededebe4d1a87c4e1f0401040c172a4c81aec6d2d9dde0dfd5b57f58483c270c01020a1e498c',
    '7a828b9baebcc8cfd2d1d1d2be4f0f0917365970777a7d808898aebec8cdd0d1cb750c0207183755676e72777e8591a2b5c3ccd1d3d3d3d3b8460d081532576e777a7c808a9eb2c0c9ced1d0b43102040d2445606b71777a818998abbbc6cfd4d5d4d4d3b23f0b07132f546d797d7c818fa3b8c5cccfd1cc7c0f02061432516972777c7c',
    '63646e8bf7efe5dfd6d0c9c6c5bfb9b7b2b0aaa19d9b9d96919120080b131f23283140434449535f615f616866676a70b2f4ece1d8d4cbcbc8c5b9b3aea8a29f9d9c97938f8e7403061321272c3643484e52525b5b575b61696d757d94f9f2e6dfd6c6b7b2b2ada9acb1aba49d989595918f700b090f15232d323f4951616b6f6d665e58',
    '84807b7774747373737474757777787a7b7b7c7d7e7f7f170031a6e7f6f3ede2d1bda48980776856443428190a07070b15294375a2c5dfedf3f5f1e7dacbbba99786827a6f63574c4431221c1d232f3f587c9ab3c6d4dde1d8cdc2b7aa9c8d86827a71665c5248352925272e394865839db3c4d1d9d9cfc5bbb0a497898782796f655a66',
    '86929ca9baddb64d807b8994979b9fafb4b7b6bfc7cccfd4b9bdbbbe8b314a2b03150b111b27373f4955667a8292a0a5bfdda3597c7e8e949a9ba2adb3b3b9c2caced4c3bfbdbfbe6f3944080a0f12131d2b383e495a697b879ba3abcbd6926578848c989ba0a9aeb8b4b9c6c8d0d0bec0bfbabc583c23010b101514253140424e5e6c7d',
    '7359596e8ca1abaeaeafb2b5b9bcbcbcbbb7b0a89f9894938f580c010410499ebcbb9a360c08134395b9b69a72595a6f8ca2adb1b2b2b3b5b9bbbcbcbbb6afa59c96939285370402061b65acbeb88b280a09184f9dbab598715a5c718da3afb5b6b5b5b6b8babcbcbab5ada39a949291701c0102092b80b5bfb5771d090b1d5ca4bab395',
    '4ad3debfc2cee0daddcad4d0cbcb2510794215467559561b1c54605bb4c8aaa4bcbfbea6070d57231e4464576de1e2bec0dee5d8cccbd4cccea40f1e5d342c5b6f6c45152d5d6393b9b5a7b1b8bab54f011a312c314a6263a8e3e1bdcae5e1cdc9d5cfcbc6550d263f45465d657c2c173e6c9fb3ae9ba8b0b2b4a31605152a3e424e6171',
    '8ca0aab1b9c3cae8e0dbd7d3cc41556674858f96a0abb2b4b7bab9babc0a1a222e41470b121c28374f5f718293a1aab0b8b9bad1d2cfcbcabc666170818d97a0adacaeb3b5bab4b9b806152937502315171c2b4158697887959ea5acb5bdbcd8d2cdcdcd575c67767f8f999ca6adaaafadaeb0b1b926252d3e4b020c1525354151637982',
    '8ba0b1b9c0c4c6cadce1dfdbd6cfbb2e2157808e949ea9b0b0b6b4b248060819324a5d703301061f3950647e96a6afb8c0c6ccd3e1e1dedcd7d2921c2e6c898f97a1aab1b5b5b38508050f22384f627210030f2d485b718ba1acb5bbbfc5ccdbe5e1dcdbd8d1521b4276888f99a2aaaeb3b5ac2007101b2d465f72580204183a53667a93',
    '909fabb4babfc1c2bcb0aaa59d96908a86817d8799a1a7abaeb1b1b1b1b1aa9c03030e100f192127334b6c8195a3acb5babcbdbcb5aba59f968f8883807d7c8c9aa0a5a9abafb1b1b0afa48f01010f13131b272d3853718594a3aeb6bcbfc1c0b6aba49d948e8983807c7d8e9aa0a5a9acaeaeadaeaa9f6d02031319171d29323f5c778a',
    '3cdee2ebe5e2e8f0edecf1ebefeaf2f1ecf0e5ecf2e8e1250b0317110b080708050a114526171a23232326251cb4e0efe7e7e7eaf2eceaf1e9efeff5e9ebeae5f3e2b815060f10080c080b040408372a0f15181b22212b1d0daae4ebeae9edeeefeeececf2f0f3f5e8e8eee9e9e3540a050e050b08070b060c1c3716120e16191a1d2214',
    '7f8da2b6c1c9d2d8dee2e9ebedf0f1ebefefefefbe56514a3e2f292613120d02040b1118212d3b475464737f8f9ca8adb7bbc4c8ced3d7dbdddfe4e6e4e3e6e8a15b56504336322a1d1b160b060b121922313d4a5868768290a2b0aeb7bec4c8ced4d7dbdde1e3e4e3e2e7e58a5a5651413933251e1b1709060b131e2732404d5b6a7885',
    '787d81838699d0cfcbc8c2b9b6b7b0afadacaaa87107091b2a364148515b60666c6d7173747273767a7d7d7c7c7f828486a7d4cfcac7c0bdbebbb3aeababaaa964080a19273740464f5b5f646c6d71747674767a7d7c7d7e7c7f828587b5d7d1ccc8c2bec0bcb5b3b1afafa952050a1f2c3a434a535e61666f7073767674767a7c7d7b7a',
    '8796a1adb5bce9e7e5d823415a1b2e4a667c909fabafb6bdbebdbdc9e3dad49b091623020c192636475a6d7f8c9ba7b1b9d8e9e6e48f2944571f39536d8395a3adb4babdbebebedddfdad43f0e1b1707131e2c3c4d5e6f7f8e9ba7b0b9e7e6e4e23e2f4a2d253f59728899a5b0b6bbbfc0c0bfe1ded8d011101c050c15222e3d4f647484',
    '8991989ea2a4a6a5999188827c7876e6c8bcb2b0aca9a5a2a09c9a96962a1a212930373d42484d5262707c868e94999ea1a2a1978e87817c7875b7d0c0b6b2aeaaa6a3a09d9b98968d0323262e353b41474c51606e79838b91969a9d9fa0958e87817d797573e3c3bbb6b2adaaa6a29f9c99978f6812222a31383e454a4f5d6b7680888f',
    '868895a2a9aeb3b8bcbbb1a572352a191b3e779faba8a2a2a9afb1b1b0b1b1aa9b8846150f020725577f8c8a898d9aa6acafb4babdb7ac97522b2a1a224b83a6aeaba6a6aeb3b3b2b2b3b1a5977329100f020b2d61848e8d8c919faaaeb1b5bbbcb2aa7e382c2b1c29578eacb2aeaaabb2b7b6b4b3b3ad9f925415130e030f366a8a918f',
    '888a8482837f7f7f7b7d7f7f131d5b85a1b2babdbcb8b4b2aca6a29c7134436402386a8295a1a8aaa9a8a7a4a09e9a999795940540691e00606481979fa8abacacaaa8a7a6a3a09c98760339830a1078988c94a4aaaaa9abaaa9a6a19d9994912f04394e040c5da3aca5a3aeb8b8b5afada9a49f99976b110c392d234a87abb3b0aaac9a',
    '6e8eceaabfbcbdb9bbbbb7bc9e5e848386878f93838182b3cab3b8afa6a5092e4b341b172e2e3841454d5c6b73c2c7b0bab8bdbfc0c0c2b96364868181868789898c8acbbeaeb8aeaa8b07334c33091e322d39454b515f6880d7c2b0c1c2b2b8bebab79e4d69878b92919086858ca8d6c4b1b7b1ab3c05414e190528373039494d576273',
    '83878c919396999fa3a5a8abadaeabadb0b2b6b6b9babababbba620801113f543e2d3043555b5b5c626d767d8182858b8f93999a9b9ea2a6a9aaa9abafafb1b2b1b5b5b4b6b5550a05154561533b384559666564686e7a82888c8d9093969a9ea0a3a8acaeafaeacadb2b5b6b7b7b7b8baac3e0a06143d5e553f363e51626867656a747c',
    '4859a87c3053e4d5832e8eae642252d5bf7332ace98a014cbbb75323b3c79447bbc5450037cee6982c71c099336cbba33e15a5e6b54d89a7551e40d4e37a196bd6c9533a8e9c5925b4f1912d73cf9435159ede8c378ad5aa3f1c9dc78a1376d7914c8ced96170d8ee4b44c619b9b6d48acb06b106bd8bc6a61b99a3b109de7a23055aca9',
    'b7d0d9dee1d4cecdd1d7e4f0f0efefe43c12100d0347cbd2d1d6c6ad8d6f4f33231a14100b0a08070a11389ac8d1d6dddccfcfd2d4dcedf0eeefeed119120e09038cd3d4d3d8c2a37a4f291a1a140e0b0a090606091b6cc0d3d8dbe0d2ced0d1d5e6f4f1f1f0ea9f0e0b08040bb5d8d8d8d9c1965a270f10130e0b0a0b0908091141a8d1',
    '8ea2b7c8d6e0e9eeebe5dfd7cfc9c5c3bebdc4c7c9c7bca8632c2e2b262a1d06050402010504081427436b889baec0cfdee8edeeebe6ded5cfcbc7c3bdc1c7c9cac3b998402c2e282a1e0b040302020303050e1e36587d95a6b7c7d9e7ededeeebe3d9d2cdc9c6bebbc3c9c9c6c0b184342d2d262712030202030405050a172b4a6d8aa0',
    '84898f929495999a9c9b9e9c9d9dc7a8b6aaaba9a5a4a09f9d989696210d58175b355b482e67496f65767c848c8e93939596989999989a9b9bbbbca7b5a5a9a39c9d9a9a9b979694052541195e375a2a476250746d7d83868e8d919295989a9a9a999a9a9fc3a5acad9fa69d9c9c9d9b9a95947001523121623c3e3458565c6e707a7f84',
    '89949ca5b8d9f2fdfcf7efd0772d1f292f3133373d42474d535a72a0c1ccccc6c29f4e19121f2b394a5c6d7b868e98a5c2e6f9fdfaf5edc871302022262e3943494e5051566184afcbd4d2cec69d4f22191d283c556c7e888d9198aacbe8f9fefbf5e9ba652b1a181d29394851524f4f54678fb6cbcfcbc7bc883e170e121f37546f828c',
    '84e0e9d1c2b5ada49f9c8870737988908d868419020c1b2f404b565b61696e7374797a7e8384fbf8ecdccabdb1a9a4b0c3b1a6a097928b847f000a192b3c48555b5f666d7276777b7c81839dfbeddecdbfb3a9a49f6a6e737677797976772f02112035424f575d63696f73747b7a7f8486e9f6e3d4c4b9aea7a2b3bcaaa29b939088827e',
    'a2a384664a321f1107020001050b1422354f6b89a5bfd4e5f1f9fdfefcf8f2e8d9c4ab8e71563e2a1b10090606090e15213248627e9ab3c9dbe8f1f6f8f7f4efe7dac8b1977b60483423170f0b0b0c1117202e425a748fa9bfd2e0eaf0f3f3f1ede6dcccb89f856a523d2b1e15100e0f12171f2b3c526b859fb6c9d8e4ebeff0efebe6b4',
    '400f2e99e0f8fefffefdfcfaf9f8f7f6f4f3f2f1f0bf5e26130e0e0f101112131415161718191a1e61b7e1eff2f2f1f0efeeedecebeae9e8e7e7db8d44231916161718191a1b1c1c1d1e1f20213b8dcae2e9ebeaeae9e8e7e6e5e5e4e3e2e1e0b66534211b1b1b1c1c1d1e1f1f20212222232864aed5e2e6e7e6e5e5e4e3e2e2e1e0dfb4',
    '7470757a7f84898e93989da2a6abafb4b8bdc1c5caced2d6dadee1e5e9ecf0f2a42d0001090f151a1f24292e34393e44494e54595e64696e73787d82878c91969ba0a4a9ae902b3a5863676c71767b80858a8f94999da2a7abb0b4b9bdc1c6caced2d6dadee2e5e9edf0f1962600020a10151a20262c32383e44494f54595e63686d727a',
    '879aa9b7c5d2dfebf4fafcfaf5ede4d8ccbeb0a29384756658493b2d201309030001050d16212e3b4a5867768594a2b1bfcddae6f1f8fbfbf8f1e8ded2c5b7a89a8b7c6d5f50423426190e060101040a121d2936445261707f8e9cabb9c7d4e1edf5fafcf9f4ece3d7cabdafa09283746557483a2c1f1309030102070f1824303e4c5b73',
    '4a1f1f202122222324243c83c7ebf6f3ece6e2e0dfdfdededddddcdbdbdad9d9ce944a1a08070e151b1e1f1f1f1f202021222323242528549ed6f1f6f1eae4e1dfdededededddcdcdbdadad8d6bc793b1910141c23282c2e2f303133343637392b1d55c1f7fff6ede8e7e6e6e5b74c0d000812181a1b1b1b3ba0e7fbf7ede6e4e3e3e2ae',
    'b4ebf6fcfefffefcf7f0e4d5c6b6a69686766656463728190d0602010103070e1a2837465666768696a5b4c3d2e0edf6fbfdfdfbf8f1e7daccbdae9e8e7f6f6051423325170c06030304070d162331404f5f6e7d8c9caab9c7d5e3eef6fafbfaf7f2e9ded0c2b4a5968778695a4c3d2f21150c070505080c15202d3b495867768493a19a',
    '6763748596a7b8c8d7e3eef5fafcfbf8f3ebe2d7cabcae9e8d7c6b5a4938291b100802000003080f1823303e4d5d6d7e8fa0b1c1d0dee9f2f8fbfbf9f5efe6dcd0c3b4a59584736251403022150c05010102060c151f2b38475666778899aabacad8e5eff6fafbfbf7f2eae1d5c9bbac9c8c7b6a594837281b1008030102040a111b2654',
    'c1f4f32b03040506070808090a0b0c0dfffcfbfaf9f8f7f7f6f5f4f32a03040506070808090a0b0c0dfffcfbfaf9f8f7f7f6f5f4f32603040506070808090a0b0c0dfffcfbfaf9f8f7f6f6f5f4f32403040506070808090a0b0c0dfffcfbfaf9f8f7f6f6f5f4f32403040506070808090a0b0c0dfffcfbfaf9f8f7f6f6f5f4f32403043b',
    'a0a38a7159422d1806000f243a51687f96acc0d4e7f6f1e0ccb6a18b755f4a3522100815283d52687e94a9bdd0e3f2eedecbb6a18c76614c3824120a16283d52687d93a8bccfe2f1eedecbb7a28c77614c3825120a16283d52687d93a8bccfe2f1eedfcbb7a28d77624d3825130b16283d52687d93a8bccfe2f1eedfcab49f8b79675862',
    'b0cd12171e1d1e1f202021222224282c2f3336396ed7c7c3c1bebcb9b7b5b2b0aeacaba9a7a5a46e535b5d5e6061626365664f22171819b3f0e9e9e8e7e6e5e4e3e2e1d9001615161718191a1a1b1c1dc1ede5e5e4e3e3e2e1e0dfdfcb0419191a1a1b1c1d1e1f1f20cdeae2e3e2e1e0dfdfdedddcba071c1b1c1d1e1f1f20212222d6ba',
    '3c0708090a0b0c0d0d0e0f101112bdf7f6f5f4f3f2f1f0efefeeedeceb360708090a0b0c0d0e0e0f1214171bcaece9e6e4e2e0dddbd9d7d5d5e5ef49030406070708090a0b0c0d0d0e0f1016defffdfcfbfaf9f8f7f7f6f5f4f3f2f1ca100406070809090a0b0c0d0e0e0f101175fafdfbfaf9f8f7f6f6f5f4f3f2f1f1f053050607083e',
    '9fafa59d5300030d1a293846535d6593f5f3ece2d5c9bcb1a89f8903020a17253443505b646ff1f5eee5d9ccc0b4aaa19a0d01081321313f4d586269e3f5f0e7dcd0c3b7ada49c2b0006101e2d3c49555f67bdf6f2eadfd3c6baafa69e6502040f1d2e3e4e5b666f88edeee5d8cabdb0a59c958b1d121e2d3e4c59646c7379cce0d6c9a2',
    '3c070809090a0b0c0d0e0e0f101130b3f2fefffefdfcfbfbfaf9f8f7f6f5f5f4f3f2f1f0e66d19040203040505060708090a0a0b0c0d0e0f0f101272dbfafffefdfcfcfbfaf9f8f7f6f6f5f4f3f2f1f0f0b4380a020203040506060708090a0b0b0c0d0e0f10102fb0f0fdfefefdfcfbfaf9f8f7f6f6f5f4f3f2f1f1f0e6701a0402023a',
    '3b051338698fa4afb5b8babbbbbbbbbbbbbbbabab9b8b8b7ad000102020304071c467696a8b1b6b9babbbbbbbbbbbbbabab9b9b8b8b7810001020304040b2655819dabb3b7b9bbbbbbbbbbbbbbbabab9b9b8b7b6260001020304051133648ba2aeb4b8babbbbbbbbbbbbbbbabab9b9b8b7b10201020203040719427294a7b0b6b9babba1',
    '5d2d3a393739393a3a3bb0f7b0c8ccc2c6c5c4c4c3c3b500314a2e383b373a3a3a3b3cabf9b2c4cdc2c5c5c3c3c3c2b5032d4c2f373c383a3b3b3b3ca9fab3c2cec2c4c5c3c3c3c2b4042b4e30373d393a3b3b3c3ca8fbb4c0cec3c3c5c3c3c3c2b406294f32363d393a3c3c3c3da6fcb5becec3c3c5c3c2c2c2b507275032363e3a3a5a',
    '42010109b2e4dbcfc2b63300061f8b9bc9f5f3ece3d7c10e061102010ab2e4dbcec2b63300061e8b9bc9f5f3ece3d7c00e061202010ab3e3dbcec1b53101061e8b9cccf5f3ece2d6be0e071203010bb4e3dacec1b53001071e8b9cccf5f3ece2d6be0e071303020bb4e3dacdc1b53001071d8a9dccf5f3ece2d6be0f071304020bb2e2b2',
    '9876220e121d0b0001030e65c0cfc7b8a99e978d40110c1327a0e3e9e3e4ecece9e2d8cbbdb1993d120f19190301020630a6cdcbbeaea29994681c0d0f1b58d3e9e7e2eaedebe6ddd1c3b7aa671c0e14200b0101031376c4cec4b5a79d968735100d152ca8e5e9e4e7edede9e2d7c9bcb0903211101b1a030102083dafcdc9bbaca0988a',
    '5c58718ba4ae9c82695038220e001c7195adc3d7e8f7f7e8d4bfa78f755c503422364f68829baea48c7259412a160406578ba4bacfe1f2f9eddbc6b0977f65514a232e46607992a9aa947b624a331e0b02347e9cb2c7dbebf8f2e1cdb7a0876e56532d283e577089a1ae9d846b533b261203146a93aac0d3e5f4f6e7d4bfa990785f515e',
    'baeae2ceb036040005155ad7e6dbc0a1340e2a6c8ba8e3eae5d4bc590900031039c5e5e0c8ab55101e5b8797daeae7d9c3801301010b26a6e3e3d0b278161548808ecbe8e8dec9a0240201071b7bdee5d7ba94241136758bb7e6e9e2cfb23f0601061854cce0d7bca04b1c346a879bd2dfd8c5ad6e220d112449a4cdcab59d71363e647f',
    '49485c5a4e4649535c64686a6d71787f878e93989fa4a9afb4b9bec2c6c9cdcfd2ce8b2b010118405b645d534e505861696f74777b818990949aa1a6acb1b6bcc0c4c8cbced1d2b6611500041b3e5b68655d5452565e6770787d81858c93989ea4abb2b5b7babdc0c2c4c6c6be935326151c2f48622e404e505b6269727c868f97a1ac9d',
    '95a4a3a13e034a4045616d7a818b9094999ba3b6ada9a7a7a59f93001f533a576d747f878f93989b9eb4afaca7a7a4a1a2190246474766757d848e93959c9dafb3aaa8a8a7a4a36a0017504b576d7c828993969b9eabb6aca9a8a8a5a49c0802375457657581859096989ea7b6b0a9a7a9a8a5a43c00114b60636c7c888e949699a2ad99',
    '4b2c3a495867768696a5b4c3d1dfebf3f4f1e9ded1c4b5a6978778685848392b1d120b0b101a26334250606f7f8e9eadbccbd8e4edf1eee7ddd1c4b7a99c8e8173665a4c311605000107132335475a6d8093a6b9cbdcebf7fbf8f0e4d5c5b4a3917f6d5b493726170c090e182533435364758697a8b8c9d8e7eff0eadfd3c5b7a898887c',
    'a4c0bebbba0100010105193f7093a9b5bcc1c2c4c5c5c4c2c1bebd0f0101010412336289a1b0b8bdbfc0c2c2c2c0bfbcbb80010102010b2756809cafb8bdc1c3c6c5c6c2c3c1bfbc04030201061d477393a7b3b9bebfc1c2c3c1c0c0bdbc030102010519416c8ca1aeb5babcbdbfbebcb9b8b5b24f0302020a1e3d5e788a99a2a7abad9a',
    '7d90a6b3a434688598a6aab3c5cf733b02153d61809daeb9bf79235d7e94aab5bdc1c4c8a02b0f0730547490a6b3bca41c537791a2b0bbc2c6c7c02b3b0222496b879baebabb2041728fa2b2bac3c7cac7354904123a618097a8b2bb2e366c89a2b1bbc1c6c8c94d3a1b0832557591a4b2bb512c65839aacb9c0c4c5cb7c304900244e75',
    '6865bf1a7fd02298dd39ad9855be2a6dd10d88de24a2d741b4625dc70f7bd41f96e137aca552c0216fcd1188dd25a0dc3fb65c5fc20c7ad31e96e037b0aa56be1a70cf118bdc24a4e042b45f5dc6077bd41b95df37a9b655bb1474cb108fd826a5df45b56364c4057fd31898dc35aabf56bb1a74cb0d8ed624a3db44b36d64c40081d141',
    '5b1aaeed5a0ba5f25c0e9dea771a6ddcaf2b3dcccd3a29bfe04814adf15e0b9cef661498e4742174d6aa313cc5d44020baea4d0ca9f5630b93ee72168fe375237ad4a03442c1d54619b2f05407a4f7680a8cee7d1580e57f207bd698334cc0d24916aef55804a1f7690c8aec831776e38a2377d3953752bdcf4e13a9fa5e009cfa6c0a7e',
    '39010a90dbd9b5492f5ab6dfe0d75500010fa7dcd7a63e3266c3e0e0d338000117b8ddd494353572cde1dfcd22000125c5ddd080303b82d4e1ddc314000137cddcca6b2c4293d9e1dcb50b00024fd3dbc3582b4aa4dce1daa10600046cd6d9b74b2e54afdcded48d08010971ced3af533958abd5d8cc830f041072c5cca85b435ea7cead',
    '80ca3280cd3279cb4372be5c6eaf7c629e97568fac4a85bc4080c1407cc04379bd536eb56e65a6885e97a0518ab04c7fb8487abc4a76ba5870b0696fa57d6498945c8aa25782af507cb35379b15976ac6671a3796c9789678b976285a05e82a25e7da76176a56e729c7b7090876ef7002948e42842d0d34952ea524551e6134181da3362',
    '9a32225fa8d0c74c264e98c6cd66243c8dc6d389293177b6d2aa392e64a6cbc04c2c4f98c8ca682f4284bce50d31c8f72e0d6edfe70b0ca7f9be0721c0ff460d56d3eb1a1696e8bf1227c6fa450a4ed4f929127fdcc6242db3eb4f1757d7ee201280e3d82623a2e668294dc4e52c2180dbd22323a1e77e2d41b4e5413073cacf30329fb2',
    '8cb1a9704f5c81a3af80585a7899aa8d65596e90a596705c67869fa17d5f607a98a4886b616f8ba19175686a7f99977d6b6c7b919782716d77899789766d7283948f7b70707b8f95827470778595877971768191897a74787e8c8b7d75787d868c8279787a818b847d7a797c86874182d0e9fc20005388a3bdcdcb031f7799b1c5d3533a',
    '69c3fefefdfddfd2d2b0a8a754000001021d2c2c49565690fcfefdfce5d2d1bda8a78804010203162c2d3a565765f8fdfcfbedd2d1cba9a7a30a0102030f2c2d2f545758effcfcfbf3d2d1d0aca7a718020304092c2e2e4f5757dcfcfbfaf7d3d0d0b4a7a733030304062b2e2f445758bafbfbfaf9d4d0d0c0a5a45e09090b0d3238395b',
    '524a64798a97a1a8aeb2b5b7b9bab05a3625364e657989969fa7adb1b4b6b8b9ba9104030a1f3d5a7183929da5acb0b4b7b8bab975373530465d7283919ca4aaafb3b5b7b8b9b624000614304e677c8c99a2a9aeb2b6b8b9ba953c3c343f556a7c8c98a1a8adb1b4b6b8b9b87903050b23425d7486959fa7acb0b3b5b6b6ac4e3f4c3e63',
    '5d506070808f9faebccad8003a4b5969798897a6b5c3d13e433f52627181909faebccad7053c4c5a6a7a8998a7b6c4d12945405363728291a0afbdcbd40b3d4e5b6b7b8a99a8b6c4d11847415564738392a1afbdcbcc113f4f5c6c7c8b9aa8b7c4d20b48425665748493a1b0becbc21640505d6d7c8b9aa9b7c5d2044943576675849392',
    'b5ac0086e7780fa9db3f3dc8c00d6fe2940496e35c25b6d02457d5ac0583e57913a4dc403fc3c1116edf940992e35e28b1d12857d1ad097fe47a17a0dc4240bfc1166cdd950d8ee35f2bacd12b57cead0e7de27a1a9cdc4541bbc11a6ada95118be2602da8d12f56caad137ae17c1d98dc4742b7c11f68d8951588e1622fa5d13356c79f',
    'c6cc6e28003a98d7f6c36d2d083b94cfefc77638113084c0e4d58a4b21206aabd3e0a865361c478dbdd9c988522f27649ec4d7b3774b2e3673a5c4d1a7714a323f78a5c0cba4724e374176a0bac7a777553f406e98b2c1af825f483e618ca8b9b8906c5344527c9cb0b9a27c604e48688ba3b2b190705b4d547794a6b1a5846a594e5f7e',
    '9bf5a9590059d9e78230139af1b3610649cfef8a3d0c8becbf68103bc3f39247077be6cb701b2eb6f49b51056bdfd8772823a8f2a458075cd7e27f331a9aeeaf5f0c4dcdea863e148beaba661540c1ef8e480f7ce4c76d2034b4f196500d6dddd3742b2aa7f0a0570d5fd5de7b362299edaa5d1251cae782401c8be8b7641a44beec8a64'];                                                  /* three cycles of each sound, at rest */
  var a=new Audio(),cur=null,raf=0,en=document.documentElement.lang.indexOf('en')===0;
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  a.preload='none';
  var ps=[].map.call(document.querySelectorAll('.player'),function(el,i){
    var h=W[i],v=[];for(var k=0;k<h.length;k+=2)v.push(parseInt(h.substr(k,2),16)/255);
    var sh=S[i],sv=[];for(k=0;k<sh.length;k+=2)sv.push(parseInt(sh.substr(k,2),16)/127.5-1);
    return {el:el,b:el.querySelector('.play'),c:el.querySelector('.wave'),v:v,sc:el.querySelector('.scope'),s:sv};
  });
  function draw(p,pos,t){
    var c=p.c,w=c.clientWidth,h=c.clientHeight,d=Math.min(window.devicePixelRatio||1,3);if(!w)return;
    if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
    var g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
    var n=Math.min(p.v.length,Math.floor((w+2)/4.5)),st=w/n,bw=Math.max(2,st-2),base=Math.round(h*.7),top=base-2,on=pos>=0;
    var hot=g.createLinearGradient(0,0,0,base);hot.addColorStop(0,'#FFD27A');hot.addColorStop(.55,'#F5A524');hot.addColorStop(1,'#E0701B');
    function bar(x,y,bh){g.beginPath();if(g.roundRect)g.roundRect(x,y,bw,bh,Math.min(bw,bh)/2);else g.rect(x,y,bw,bh);g.fill()}
    for(var i=0;i<n;i++){
      var x0=i*p.v.length/n,x1=(i+1)*p.v.length/n,m=0;for(var k=Math.floor(x0);k<Math.ceil(x1);k++)m=Math.max(m,p.v[k]||0);
      var q=(i+.5)/n,s=1;
      if(on&&!calm){var z=(q-pos)*n;s=1+Math.exp(-z*z/7)*(.16+.12*Math.sin(t/70+i*1.7))}
      var bh=Math.max(bw,Math.min(top,m*top*.84*s)),x=i*st+(st-bw)/2,played=on&&q<=pos;
      g.fillStyle=hot;g.globalAlpha=on?(played?1:.3):.62;bar(x,base-bh,bh);
      g.globalAlpha=on?(played?.32:.1):.17;bar(x,base+2,Math.max(1.5,bh*.36));      /* the reflection */
    }
    g.globalAlpha=1;
    if(on){var px=Math.max(1,Math.min(w-1,pos*w));g.fillStyle='#FFF3DC';g.shadowColor='#F5A524';g.shadowBlur=8;g.fillRect(px-.75,0,1.5,h);g.shadowBlur=0}
  }
  /* ---- the oscilloscope ---- */
  var RATE=22050,pcm=null,peak=1,per=0,tick={t:0,at:0};
  function trace(p,v,live){                                    /* v: samples in -1..1 across the screen */
    var c=p.sc,w=c.clientWidth,h=c.clientHeight,d=Math.min(window.devicePixelRatio||1,2);if(!w)return;
    if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
    var g=c.getContext('2d'),i,m=h/2,r=h*.4;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
    g.lineWidth=1;g.strokeStyle='rgba(127,233,255,.07)';g.beginPath();
    for(i=1;i<8;i++){g.moveTo(Math.round(w*i/8)+.5,0);g.lineTo(Math.round(w*i/8)+.5,h)}
    g.moveTo(0,Math.round(m-r)+.5);g.lineTo(w,Math.round(m-r)+.5);g.moveTo(0,Math.round(m+r)+.5);g.lineTo(w,Math.round(m+r)+.5);g.stroke();
    g.strokeStyle='rgba(127,233,255,.2)';g.beginPath();g.moveTo(0,Math.round(m)+.5);g.lineTo(w,Math.round(m)+.5);g.stroke();
    g.beginPath();for(i=0;i<v.length;i++){var x=i*w/(v.length-1),y=m-Math.max(-1.15,Math.min(1.15,v[i]))*r;i?g.lineTo(x,y):g.moveTo(x,y)}
    g.lineJoin=g.lineCap='round';g.strokeStyle='#7FE9FF';
    if(live){g.globalAlpha=.1;g.lineWidth=11;g.stroke();g.globalAlpha=.22;g.lineWidth=6;g.stroke();g.globalAlpha=1;g.lineWidth=2.2;g.stroke()}
    else{g.globalAlpha=.12;g.lineWidth=6;g.stroke();g.globalAlpha=.6;g.lineWidth=1.8;g.stroke()}
    g.globalAlpha=1;
  }
  function load(p){                                            /* the file again (from the cache), as samples */
    var C=window.OfflineAudioContext||window.webkitOfflineAudioContext;pcm=null;per=0;
    if(!C||!window.fetch||calm)return;
    fetch(p.b.dataset.src).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){
      return new Promise(function(ok,no){new C(1,1,RATE).decodeAudioData(b,ok,no)});
    }).then(function(b){
      if(cur!==p)return;var l=b.getChannelData(0),r=b.numberOfChannels>1?b.getChannelData(1):l,o=new Float32Array(l.length),m=.01;
      for(var i=0;i<o.length;i++){o[i]=(l[i]+r[i])/2;m=Math.max(m,Math.abs(o[i]))}
      peak=m;pcm=o;
    }).catch(function(){});
  }
  function period(i){                                          /* autocorrelation, on every 4th sample: 30 to 690 Hz */
    var n=300,c=[],best=0,l,j;
    for(l=0;l<185;l++){var s=0,e=1e-6,f=1e-6;for(j=0;j<n;j++){var q=pcm[i+4*j]||0,u=pcm[i+4*(j+l)]||0;s+=q*u;e+=q*q;f+=u*u}c.push(s/Math.sqrt(e*f))}
    for(l=9;l<184;l++)if(c[l]>=c[l-1]&&c[l]>=c[l+1]&&c[l]>best)best=c[l];
    if(best<.5)return 0;
    for(l=9;l<184;l++)if(c[l]>best-.04&&c[l]>=c[l-1]&&c[l]>=c[l+1])return 4*l;
    return 0;
  }
  function scope(p,now){
    if(!pcm){trace(p,p.s,true);return}
    var ct=a.currentTime;if(ct!==tick.t){tick.t=ct;tick.at=now}                    /* some browsers move the clock in steps */
    var i=Math.floor((ct+Math.min(.25,Math.max(0,now-tick.at)/1000))*RATE),P=period(i);
    if(P)per=per&&Math.abs(P/per-1)<.12?per+(P-per)*.35:P;
    var L=Math.round(per||400),k=Math.max(2,L>>2),sum=0,j,bi=0,bs=-1,lp=[];
    for(j=-k;j<L+k;j++){sum+=(pcm[i+j]||0)-(pcm[i+j-k]||0);lp.push(sum)}            /* (low-passed: the trigger holds on the body of the note) */
    for(j=k;j<L+k-1;j++)if(lp[j-1]<=0&&lp[j]>0){var sl=lp[Math.min(lp.length-1,j+(k>>1))]-lp[j-(k>>1)];if(sl>bs){bs=sl;bi=j-k-(k>>1)}}
    var n=220,v=new Array(n);for(j=0;j<n;j++){var f=i+bi+j*3*L/(n-1),q=Math.floor(f),z=f-q;v[j]=((pcm[q]||0)*(1-z)+(pcm[q+1]||0)*z)/peak*1.05}
    trace(p,v,true);
  }
  function pos(){return a.duration?a.currentTime/a.duration:0}
  function loop(t){if(!cur)return;draw(cur,pos(),t);if(!calm)scope(cur,t);raf=requestAnimationFrame(loop)}
  function label(p,on){p.b.setAttribute('aria-pressed',on?'true':'false');p.el.classList.toggle('on',on);p.b.querySelector('.pl').textContent=on?(en?'Stop':'Parar'):(en?'Listen':'Ouvir')}
  function stop(){if(!cur)return;var p=cur;cur=null;cancelAnimationFrame(raf);a.pause();label(p,false);draw(p,-1,0);trace(p,p.s,false);pcm=null}
  function err(p){p.b.querySelector('.pl').textContent=en?'Error':'Erro'}
  function play(p,at){
    if(cur!==p){stop();cur=p;label(p,true);a.src=p.b.dataset.src;load(p);raf=requestAnimationFrame(loop)}
    if(at!=null){var go=function(){if(cur===p&&a.duration)a.currentTime=at*a.duration};if(a.readyState>0)go();else a.addEventListener('loadedmetadata',go,{once:true})}
    var r=a.play();if(r&&r.catch)r.catch(function(x){if(cur===p&&x.name!=='AbortError'){stop();err(p)}});
  }
  a.addEventListener('ended',stop);
  a.addEventListener('error',function(){var p=cur;stop();if(p)err(p)});
  ps.forEach(function(p){
    p.el.hidden=false;
    p.b.addEventListener('click',function(){cur===p?stop():play(p)});
    p.c.addEventListener('click',function(e){var r=p.c.getBoundingClientRect();play(p,Math.max(0,Math.min(.995,(e.clientX-r.left)/r.width)))});
  });
  function all(){ps.forEach(function(p){if(p!==cur){draw(p,-1,0);trace(p,p.s,false)}})}
  all();
  if(window.ResizeObserver&&ps[0])new ResizeObserver(all).observe(ps[0].c);else window.addEventListener('resize',all);
})();
